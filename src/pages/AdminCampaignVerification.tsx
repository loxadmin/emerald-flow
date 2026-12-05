import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import AdminLayout from "@/components/AdminLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Check, FileText, Loader2, Mail, RefreshCw } from "lucide-react";
import { friendlyError, functionError } from "@/lib/errors";
import { campaignVerificationStatusLabel } from "@/lib/campaign-verification";

type CaseRow = {
  id: string;
  advertiser_id: string;
  source: string;
  campaign_id: string | null;
  package_order_id: string | null;
  switch_order_id: string | null;
  status: string;
  requested_documents: string | null;
  admin_notes: string | null;
  created_at: string;
};

type DocumentRow = {
  id: string;
  case_id: string;
  document_type: string;
  file_name: string;
  storage_path: string;
  created_at: string;
};

type Profile = { id: string; email: string | null; full_name: string | null; company_name: string | null };

export default function AdminCampaignVerification() {
  const [cases, setCases] = useState<CaseRow[]>([]);
  const [profiles, setProfiles] = useState<Record<string, Profile>>({});
  const [documents, setDocuments] = useState<DocumentRow[]>([]);
  const [requests, setRequests] = useState<Record<string, string>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [openingId, setOpeningId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from("campaign_verification_cases" as any).select("*").order("created_at", { ascending: false }).limit(500);
    if (error) {
      toast.error(friendlyError(error, "Could not load verification requests"));
      setLoading(false);
      return;
    }
    const rows = (data || []) as unknown as CaseRow[];
    setCases(rows);
    const ids = [...new Set(rows.map((row) => row.advertiser_id))];
    if (ids.length) {
      const [{ data: people, error: profileError }, { data: docs, error: documentError }] = await Promise.all([
        supabase.from("profiles").select("id,email,full_name,company_name").in("id", ids),
        supabase.from("campaign_verification_documents" as any).select("*").in("case_id", rows.map((row) => row.id)).order("created_at", { ascending: false }),
      ]);
      if (profileError) toast.error(friendlyError(profileError, "Could not load advertiser details"));
      if (documentError) toast.error(friendlyError(documentError, "Could not load submitted documents"));
      const profileMap: Record<string, Profile> = {};
      ((people || []) as Profile[]).forEach((profile) => { profileMap[profile.id] = profile; });
      setProfiles(profileMap);
      setDocuments((docs || []) as unknown as DocumentRow[]);
    } else {
      setProfiles({});
      setDocuments([]);
    }
    setLoading(false);
  }, []);

  useEffect(() => { void load(); }, [load]);

  const requestMore = async (row: CaseRow) => {
    const requested = (requests[row.id] || "").trim();
    if (!requested) return toast.error("List the information or documents needed");
    setBusyId(row.id);
    const { data, error } = await supabase.functions.invoke("campaign-verification-email", {
      body: { case_id: row.id, requested_documents: requested, admin_notes: (notes[row.id] || "").trim() },
    });
    setBusyId(null);
    if (error || (data as any)?.error) {
      toast.error(error ? await functionError(error, "Could not send the document request") : String((data as any).error));
      await load();
      return;
    }
    toast.success("Request sent and advertiser emailed");
    await load();
  };

  const approve = async (row: CaseRow) => {
    if (!confirm("Mark this advertiser's campaign verification as approved?")) return;
    setBusyId(row.id);
    const { data: authData } = await supabase.auth.getUser();
    const { error } = await supabase.from("campaign_verification_cases" as any)
      .update({ status: "approved", admin_notes: (notes[row.id] || "").trim() || null, reviewed_by: authData.user?.id, reviewed_at: new Date().toISOString() })
      .eq("id", row.id).neq("status", "approved");
    setBusyId(null);
    if (error) return toast.error(friendlyError(error, "Could not approve verification"));
    toast.success("Verification approved");
    await load();
  };

  const openDocument = async (doc: DocumentRow) => {
    setOpeningId(doc.id);
    const { data, error } = await supabase.storage.from("business-documents").createSignedUrl(doc.storage_path, 300);
    setOpeningId(null);
    if (error || !data?.signedUrl) return toast.error(friendlyError(error, "Could not open this document"));
    window.open(data.signedUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <AdminLayout>
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-5">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Campaign verification</h1>
            <p className="mt-1 text-sm text-muted-foreground">Review private documents for app and website advertisers.</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => void load()} disabled={loading}>
            <RefreshCw className={`mr-2 h-4 w-4 ${loading ? "animate-spin" : ""}`} />Refresh
          </Button>
        </div>

        {loading ? <div className="flex items-center gap-2 py-12 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Loading requests</div> : cases.length === 0 ? (
          <p className="border-y border-border py-12 text-center text-sm text-muted-foreground">No campaign verification requests.</p>
        ) : (
          <div className="divide-y divide-border">
            {cases.map((row) => {
              const profile = profiles[row.advertiser_id];
              const rowDocs = documents.filter((doc) => doc.case_id === row.id);
              return (
                <section key={row.id} className="space-y-5 py-6 first:pt-0">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="font-semibold text-foreground">{profile?.company_name || profile?.full_name || profile?.email || row.advertiser_id}</h2>
                      <p className="mt-1 text-xs text-muted-foreground">{profile?.email || "No email address"} · {row.source} · {new Date(row.created_at).toLocaleDateString()}</p>
                      {(row.campaign_id || row.package_order_id || row.switch_order_id) && (
                        <p className="mt-1 break-all text-[11px] text-muted-foreground">Order reference: {row.campaign_id || row.package_order_id || row.switch_order_id}</p>
                      )}
                    </div>
                    <Badge variant="outline">{campaignVerificationStatusLabel(row.status)}</Badge>
                  </div>

                  <div className="grid gap-6 lg:grid-cols-2">
                    <div className="space-y-3">
                      <h3 className="text-sm font-medium text-foreground">Submitted documents ({rowDocs.length})</h3>
                      {rowDocs.length === 0 ? <p className="text-sm text-muted-foreground">No files submitted yet.</p> : rowDocs.map((doc) => (
                        <div key={doc.id} className="flex items-center justify-between gap-3 border-b border-border py-2 last:border-0">
                          <div className="flex min-w-0 items-center gap-2">
                            <FileText className="h-4 w-4 shrink-0 text-muted-foreground" />
                            <div className="min-w-0">
                              <p className="truncate text-sm text-foreground">{doc.file_name}</p>
                              <p className="text-xs text-muted-foreground">{doc.document_type}</p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm" onClick={() => openDocument(doc)} disabled={openingId === doc.id}>
                            {openingId === doc.id ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Open"}
                          </Button>
                        </div>
                      ))}
                      {row.requested_documents && <p className="whitespace-pre-wrap text-xs text-muted-foreground">Latest request: {row.requested_documents}</p>}
                    </div>

                    {row.status !== "approved" && (
                      <div className="space-y-3">
                        <Textarea value={requests[row.id] ?? row.requested_documents ?? ""} onChange={(event) => setRequests((current) => ({ ...current, [row.id]: event.target.value }))} maxLength={2000} rows={3} placeholder="List specific documents or information required" aria-label="Requested documents or information" />
                        <Textarea value={notes[row.id] ?? row.admin_notes ?? ""} onChange={(event) => setNotes((current) => ({ ...current, [row.id]: event.target.value }))} maxLength={2000} rows={2} placeholder="Optional internal review note" aria-label="Admin review note" />
                        <div className="flex flex-wrap gap-2">
                          <Button onClick={() => void requestMore(row)} disabled={busyId === row.id}>
                            {busyId === row.id ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Mail className="mr-2 h-4 w-4" />}
                            Request information and email
                          </Button>
                          <Button variant="outline" onClick={() => void approve(row)} disabled={busyId === row.id}>
                            <Check className="mr-2 h-4 w-4" />Approve verification
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}