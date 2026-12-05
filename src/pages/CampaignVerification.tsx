import { ChangeEvent, useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { FileCheck2, FileText, Loader2, Upload } from "lucide-react";
import { friendlyError } from "@/lib/errors";
import { campaignVerificationStatusLabel } from "@/lib/campaign-verification";

type VerificationCase = {
  id: string;
  status: string;
  requested_documents: string | null;
  admin_notes: string | null;
  source: string;
  created_at: string;
};

type VerificationDocument = {
  id: string;
  document_type: string;
  file_name: string;
  storage_path: string;
  created_at: string;
};

const MAX_FILE_BYTES = 15 * 1024 * 1024;
const ACCEPTED_TYPES = new Set(["application/pdf", "image/jpeg", "image/png", "image/webp"]);

export default function CampaignVerification() {
  const { user } = useAuth();
  const [verificationCase, setVerificationCase] = useState<VerificationCase | null>(null);
  const [documents, setDocuments] = useState<VerificationDocument[]>([]);
  const [documentLabel, setDocumentLabel] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [openingId, setOpeningId] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!user?.id) return;
    setLoading(true);
    const { data: row, error } = await supabase
      .from("campaign_verification_cases" as any)
      .select("id,status,requested_documents,admin_notes,source,created_at")
      .eq("advertiser_id", user.id)
      .maybeSingle();
    if (error) {
      toast.error(friendlyError(error, "Could not load verification status"));
      setLoading(false);
      return;
    }
    const current = row as unknown as VerificationCase | null;
    setVerificationCase(current);
    if (current) {
      const { data: rows, error: documentError } = await supabase
        .from("campaign_verification_documents" as any)
        .select("id,document_type,file_name,storage_path,created_at")
        .eq("case_id", current.id)
        .order("created_at", { ascending: false });
      if (documentError) toast.error(friendlyError(documentError, "Could not load uploaded documents"));
      setDocuments((rows || []) as unknown as VerificationDocument[]);
    } else {
      setDocuments([]);
    }
    setLoading(false);
  }, [user?.id]);

  useEffect(() => { void load(); }, [load]);

  const chooseFiles = (event: ChangeEvent<HTMLInputElement>) => {
    const chosen = Array.from(event.target.files || []);
    if (chosen.length > 8) {
      toast.error("Choose no more than 8 files at a time");
      event.target.value = "";
      return;
    }
    const invalid = chosen.find((file) => !ACCEPTED_TYPES.has(file.type) || file.size > MAX_FILE_BYTES);
    if (invalid) {
      toast.error("Upload PDF, JPG, PNG, or WebP files up to 15 MB each");
      event.target.value = "";
      return;
    }
    setFiles(chosen);
  };

  const uploadDocuments = async () => {
    if (!user?.id || !verificationCase) return;
    if (!documentLabel.trim()) return toast.error("Describe the document you are uploading");
    if (files.length === 0) return toast.error("Choose at least one document");
    setUploading(true);
    const uploadedPaths: string[] = [];
    try {
      const rows = [];
      for (const file of files) {
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-120) || "document";
        const path = `${user.id}/${verificationCase.id}/${Date.now()}-${crypto.randomUUID()}-${safeName}`;
        const { error } = await supabase.storage.from("business-documents").upload(path, file, {
          contentType: file.type,
          upsert: false,
        });
        if (error) throw error;
        uploadedPaths.push(path);
        rows.push({
          case_id: verificationCase.id,
          document_type: documentLabel.trim().slice(0, 120),
          file_name: file.name.slice(0, 255),
          storage_path: path,
        });
      }
      const { error } = await supabase.from("campaign_verification_documents" as any).insert(rows as any);
      if (error) throw error;
      toast.success("Documents submitted for review");
      setFiles([]);
      setDocumentLabel("");
      await load();
    } catch (error) {
      if (uploadedPaths.length) await supabase.storage.from("business-documents").remove(uploadedPaths);
      toast.error(friendlyError(error, "Could not upload documents"));
    } finally {
      setUploading(false);
    }
  };

  const openDocument = async (doc: VerificationDocument) => {
    setOpeningId(doc.id);
    const { data, error } = await supabase.storage.from("business-documents").createSignedUrl(doc.storage_path, 300);
    setOpeningId(null);
    if (error || !data?.signedUrl) return toast.error(friendlyError(error, "Could not open this document"));
    window.open(data.signedUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl space-y-7">
        <header className="border-b border-border pb-5">
          <div className="flex items-center gap-3">
            <FileCheck2 className="h-5 w-5 text-primary" />
            <h1 className="text-2xl font-semibold text-foreground">Campaign verification</h1>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">Submit business or platform documents requested for your app or website campaigns.</p>
        </header>

        {loading ? (
          <div className="flex items-center gap-2 py-12 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading verification status</div>
        ) : !verificationCase ? (
          <div className="border-y border-border py-8 text-sm text-muted-foreground">
            There is no campaign document verification request for this account.
          </div>
        ) : (
          <>
            <section className="space-y-4 border-b border-border pb-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-semibold text-foreground">Verification status</h2>
                <Badge variant="outline">{campaignVerificationStatusLabel(verificationCase.status)}</Badge>
              </div>
              {verificationCase.requested_documents && (
                <div className="space-y-1">
                  <h3 className="text-sm font-medium text-foreground">Requested from you</h3>
                  <p className="whitespace-pre-wrap text-sm text-muted-foreground">{verificationCase.requested_documents}</p>
                </div>
              )}
              {verificationCase.admin_notes && <p className="whitespace-pre-wrap text-sm text-muted-foreground">{verificationCase.admin_notes}</p>}
            </section>

            {verificationCase.status === "awaiting_documents" || verificationCase.status === "more_info_requested" ? (
              <section className="space-y-4 border-b border-border pb-6">
                <div>
                  <h2 className="text-base font-semibold text-foreground">Upload documents</h2>
                  <p className="mt-1 text-sm text-muted-foreground">Documents stay private and are only available to you and authorized reviewers.</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="document-label">What does this document show?</Label>
                  <Input id="document-label" value={documentLabel} onChange={(event) => setDocumentLabel(event.target.value)} maxLength={120} placeholder="Business registration, app listing, website ownership..." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="verification-files">Files</Label>
                  <Input id="verification-files" type="file" multiple accept="application/pdf,image/jpeg,image/png,image/webp" onChange={chooseFiles} />
                  <p className="text-xs text-muted-foreground">PDF, JPG, PNG, or WebP. Up to 8 files, 15 MB each.</p>
                  {files.length > 0 && <p className="text-xs text-foreground">{files.map((file) => file.name).join(", ")}</p>}
                </div>
                <Button onClick={uploadDocuments} disabled={uploading || loading}>
                  {uploading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
                  {uploading ? "Uploading..." : "Submit documents"}
                </Button>
              </section>
            ) : null}

            <section className="space-y-3">
              <h2 className="text-base font-semibold text-foreground">Submitted documents</h2>
              {documents.length === 0 ? (
                <p className="text-sm text-muted-foreground">No documents submitted yet.</p>
              ) : documents.map((doc) => (
                <div key={doc.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-border py-3 last:border-0">
                  <div className="flex min-w-0 items-center gap-3">
                    <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">{doc.file_name}</p>
                      <p className="text-xs text-muted-foreground">{doc.document_type}</p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => openDocument(doc)} disabled={openingId === doc.id}>
                    {openingId === doc.id ? <Loader2 className="mr-2 h-3.5 w-3.5 animate-spin" /> : null}Open
                  </Button>
                </div>
              ))}
            </section>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}