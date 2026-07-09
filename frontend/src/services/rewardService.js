// Mock rewards service.
export const rewardService = {
  async fetchRewards() {
    await new Promise((r) => setTimeout(r, 400));
    return [
      { id: "extra-6h", title: "+6 Hours Online", cost: "Watch 1 more ad", icon: "clock" },
      { id: "extra-24h", title: "+24 Hours Online", cost: "Refer 3 friends", icon: "gift" },
      { id: "discount", title: "20% Off Fibre Upgrade", cost: "Sponsored by StreamPlus", icon: "tag" },
    ];
  },

  async redeemReward(rewardId) {
    await new Promise((r) => setTimeout(r, 500));
    return { ok: true, rewardId, redeemedAt: new Date().toISOString() };
  },
};
