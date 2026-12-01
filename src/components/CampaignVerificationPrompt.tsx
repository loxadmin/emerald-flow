import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FileCheck2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { shouldPromptForCampaignVerification } from "@/lib/campaign-verification";

export default function CampaignVerificationPrompt() {
  const { user } = useAuth();
  const location = useLocation();
  const [status, setStatus] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!user?.id) {
      setStatus(null);
      return;
    }
    let active = true;
    const refresh = async () => {
      const { data } = await supabase.from("campaign_verification_cases" as any)
        .select("status").eq("advertiser_id", user.id).maybeSingle();
      if (active) setStatus((data as { status?: string } | null)?.status || null);
    };
    void refresh();
    const channel = supabase.channel(`campaign-verification-${user.id}-${crypto.randomUUID()}`)
      .on("postgres_changes", {
        event: "*", schema: "public", table: "campaign_verification_cases", filter: `advertiser_id=eq.${user.id}`,
      }, (payload) => {
        const next = payload.new as { status?: string };
        if (active) setStatus(next?.status || null);
      }).subscribe();
    return () => {
      active = false;
      void supabase.removeChannel(channel);
    };
  }, [user?.id]);

  useEffect(() => {
    setOpen(location.pathname !== "/campaign-verification" && shouldPromptForCampaignVerification(status));
  }, [location.pathname, status]);

  if (!shouldPromptForCampaignVerification(status)) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary"><FileCheck2 className="h-5 w-5" /></div>
          <DialogTitle>{status === "more_info_requested" ? "More documents are needed" : "Add campaign verification documents"}</DialogTitle>
          <DialogDescription>
            Your paid campaign is with the review team. Add the requested app, website, or business documents to complete verification.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Later</Button>
          <Button asChild><Link to="/campaign-verification">Add documents</Link></Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}