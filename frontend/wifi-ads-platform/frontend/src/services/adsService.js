import { apiClient } from "@/services/apiClient";

export const adsService = {
  async fetchAd({ signal } = {}) {
    const res = await fetch(
      "/api/ads/display?placementKey=zuree_native_feed&width=300&height=250",
      { cache: "no-store", signal }
    );
    const data = await res.json();
    if (!res.ok || data.noBid) {
      const error = new Error(data.reason || "No ad returned");
      error.reason = data.reason;
      error.placementKey = data.placementKey;
      error.noBid = Boolean(data.noBid);
      throw error;
    }
    return data.ad;
  },
  startAd(userId, advertisementId) {
    return apiClient.post("/api/ads/start", { userId, advertisementId });
  },
  completeAd(userId, advertisementId) {
    return apiClient.post("/api/ads/complete", { userId, advertisementId });
  },
};
