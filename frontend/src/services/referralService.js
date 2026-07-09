import { apiClient } from "@/services/apiClient";

export const referralService = {
  async createReferral(userId) {
    const res = await apiClient.post(`/api/referrals/create?userId=${userId}`);
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    return { code: res.referralCode, link: `${origin}/ads?ref=${res.referralCode}` };
  },

  redeemReferral({ referredUserId, referralCode }) {
    return apiClient.post("/api/referrals/redeem", { referredUserId, referralCode });
  },

  completeReferralAd({ referredUserId, referralCode }) {
    return apiClient.post("/api/referrals/complete-ad", { referredUserId, referralCode });
  },

  async checkReferralStatus(referralCode) {
    const res = await apiClient.get(`/api/referrals/status?referralCode=${referralCode}`);
    return { status: res.rewardGiven ? "verified" : "pending" };
  },
};