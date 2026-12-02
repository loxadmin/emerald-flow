import { describe, it, expect } from "vitest";
import { isWalletActivationBlocked, shouldPromptForCampaignVerification } from "@/lib/campaign-verification";

describe("campaign verification and wallet activation rules", () => {
  it("prompts when initial or follow-up documents are requested", () => {
    expect(shouldPromptForCampaignVerification("awaiting_documents")).toBe(true);
    expect(shouldPromptForCampaignVerification("more_info_requested")).toBe(true);
    expect(shouldPromptForCampaignVerification("pending_review")).toBe(false);
    expect(shouldPromptForCampaignVerification("approved")).toBe(false);
  });

  it("only blocks unactivated wallets when admins require activation", () => {
    expect(isWalletActivationBlocked(true, false)).toBe(true);
    expect(isWalletActivationBlocked(false, false)).toBe(false);
    expect(isWalletActivationBlocked(true, true)).toBe(false);
  });
});
