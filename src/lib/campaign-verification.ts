export type CampaignVerificationStatus =
  | "awaiting_documents"
  | "pending_review"
  | "more_info_requested"
  | "approved";

export const shouldPromptForCampaignVerification = (status: string | null | undefined) =>
  status === "awaiting_documents" || status === "more_info_requested";

export const isWalletActivationBlocked = (
  activationRequired: boolean,
  walletActivated: boolean | null | undefined,
) => activationRequired && walletActivated !== true;

export const campaignVerificationStatusLabel = (status: string) => {
  switch (status) {
    case "awaiting_documents": return "Documents needed";
    case "pending_review": return "Under review";
    case "more_info_requested": return "More information needed";
    case "approved": return "Verified";
    default: return status.replace(/_/g, " ");
  }
};