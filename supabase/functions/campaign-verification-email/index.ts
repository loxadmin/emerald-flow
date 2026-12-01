import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { ...corsHeaders, "Content-Type": "application/json" },
});

const escapeHtml = (value: string) => value
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;")
  .replace(/'/g, "&#39;");

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) return json({ error: "Unauthorized" }, 401);
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    const resendKey = Deno.env.get("RESEND_API_KEY");
    if (!supabaseUrl || !serviceKey || !anonKey) return json({ error: "Email service is not configured" }, 503);
    if (!resendKey) return json({ error: "Email delivery is not configured; no request was sent" }, 503);

    const service = createClient(supabaseUrl, serviceKey);
    const userClient = createClient(supabaseUrl, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data: { user }, error: authError } = await userClient.auth.getUser(authHeader.slice(7));
    if (authError || !user) return json({ error: "Invalid sign-in session" }, 401);

    const { data: role, error: roleError } = await service.from("user_roles")
      .select("role").eq("user_id", user.id).eq("role", "admin").maybeSingle();
    if (roleError || !role) return json({ error: "Admin access required" }, 403);

    const body = await req.json().catch(() => null);
    const caseId = typeof body?.case_id === "string" ? body.case_id : "";
    const requestedDocuments = typeof body?.requested_documents === "string" ? body.requested_documents.trim() : "";
    const adminNotes = typeof body?.admin_notes === "string" ? body.admin_notes.trim() : "";
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(caseId)) {
      return json({ error: "A valid verification request is required" }, 400);
    }
    if (!requestedDocuments || requestedDocuments.length > 2000 || adminNotes.length > 2000) {
      return json({ error: "List the requested documents and keep notes under 2,000 characters" }, 400);
    }

    const { data: verificationCase, error: caseError } = await service.from("campaign_verification_cases")
      .select("id,advertiser_id,status").eq("id", caseId).maybeSingle();
    if (caseError || !verificationCase) return json({ error: "Verification request not found" }, 404);
    if (verificationCase.status === "approved") return json({ error: "This verification is already approved" }, 409);

    const { data: profile, error: profileError } = await service.from("profiles")
      .select("email,full_name").eq("id", verificationCase.advertiser_id).maybeSingle();
    if (profileError || !profile?.email) return json({ error: "Advertiser email address is unavailable" }, 422);

    const { error: updateError } = await service.from("campaign_verification_cases").update({
      status: "more_info_requested",
      requested_documents: requestedDocuments,
      admin_notes: adminNotes || null,
      reviewed_by: user.id,
      reviewed_at: new Date().toISOString(),
    }).eq("id", caseId);
    if (updateError) return json({ error: "Could not save the document request" }, 500);

    const safeName = escapeHtml(profile.full_name || "there");
    const safeRequest = escapeHtml(requestedDocuments).replace(/\n/g, "<br>");
    const appUrl = "https://karbali.com/campaign-verification";
    const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#1f2937;line-height:1.6"><main style="max-width:600px;margin:32px auto;padding:24px"><h1 style="font-size:22px">More information needed for campaign verification</h1><p>Hello ${safeName},</p><p>Please upload the following documents or information so we can complete the review:</p><p>${safeRequest}</p><p><a href="${appUrl}" style="display:inline-block;padding:12px 18px;background:#059669;color:#fff;text-decoration:none;border-radius:6px">Upload documents</a></p><p>You can sign in to your Karbali account to submit private files.</p></main></body></html>`;
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Karbali Ads <noreply@karbali.com>",
        to: [profile.email],
        subject: "More information needed for your campaign verification",
        html,
      }),
    });
    if (!emailResponse.ok) {
      console.error("Campaign verification email failed", emailResponse.status);
      return json({ error: "The request was saved, but the email could not be sent. Please retry the request." }, 502);
    }
    return json({ ok: true });
  } catch (error) {
    console.error("campaign-verification-email error", error);
    return json({ error: "Could not process the document request" }, 500);
  }
});