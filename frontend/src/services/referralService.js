import { apiClient } from "@/services/apiClient";

export const referralService = {
  async createReferral(userId) {
    const res = await apiClient.post(`/api/referrals/create?userId=${userId}`);
    // Backend returns a placeholder domain — build our own link so it
    // actually points at this app.
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    return { code: res.referralCode, link: `${origin}/ads?ref=${res.referralCode}` };
  },

  redeemReferral({ referredUserId, referralCode }) {
    return apiClient.post("/api/referrals/redeem", { referredUserId, referralCode });
  },

  async checkReferralStatus(referralCode) {
    const res = await apiClient.get(`/api/referrals/status?referralCode=${referralCode}`);
    return { status: res.rewardGiven ? "verified" : "pending" };
  },
};
