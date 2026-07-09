import { resolvePlacementSize } from "@/lib/ssp/resolvePlacementSize";

const DEFAULT_AD_UNIT_ID = "cc6bcba1-a996-4d4c-834f-1823bfbc2930";

function randomId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function buildBidRequest({
  placementKey = process.env.SSP_PLACEMENT_KEY || "zuree_native_feed",
  adUnitId = process.env.SSP_AD_UNIT_ID || DEFAULT_AD_UNIT_ID,
  floorPrice = process.env.SSP_FLOOR_PRICE || 1,
  width = 300,
  height = 250,
  userAgent = "ZureeCaptivePortal-Server/1.0",
  siteDomain,
  pageUrl,
} = {}) {
  const size = resolvePlacementSize({ width, height }, placementKey);
  const nativeRequest = {
    ver: "1.2",
    assets: [
      {
        id: 1,
        required: 1,
        img: { type: 3, w: size.width, h: size.height },
      },
    ],
  };

  return {
    id: randomId(),
    imp: [
      {
        id: randomId(),
        tagid: adUnitId,
        native: {
          request: JSON.stringify(nativeRequest),
        },
        bidfloor: Number(floorPrice) || 1,
        ext: {
          zuree: {
            placementKey,
            format: "NATIVE",
            size: { w: size.width, h: size.height },
          },
        },
      },
    ],
    site: {
      id: process.env.SSP_SITE_APP_ID,
      domain:
        process.env.ZUREE_PORTAL_DOMAIN ||
        process.env.NEXT_PUBLIC_ZUREE_DOMAIN ||
        siteDomain,
      page: pageUrl,
      publisher: { id: process.env.SSP_PUBLISHER_ID },
    },
    at: 2,
    tmax: 500,
    device: {
      ua: userAgent,
      devicetype: 1,
    },
  };
}
