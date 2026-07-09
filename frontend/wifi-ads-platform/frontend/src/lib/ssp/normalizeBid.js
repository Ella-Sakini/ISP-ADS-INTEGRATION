import { detectCreative } from "@/lib/ssp/detectCreative";
import { resolvePlacementSize } from "@/lib/ssp/resolvePlacementSize";

function parseJson(value) {
  if (!value || typeof value !== "string") return null;
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

function asArray(value) {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function normalizeNativeAdm(adm) {
  const parsed = parseJson(adm);
  const native = parsed?.native ?? parsed;
  const assets = native?.assets ?? [];
  const image = assets.find((asset) => asset.img?.url)?.img;
  const video = assets.find((asset) => asset.video)?.video;
  const title = assets.find((asset) => asset.title?.text)?.title?.text;

  return {
    imageUrl: image?.url ?? null,
    videoUrl: video?.vasttag ?? null,
    clickUrl: native?.link?.url ?? null,
    impressionUrls: native?.imptrackers ?? [],
    title: title ?? null,
  };
}

export function normalizeBidResponse(response, options = {}) {
  const bid = response?.seatbid?.[0]?.bid?.[0];
  if (!bid) return { noBid: true, reason: "empty_seatbid" };

  const nativeAd = normalizeNativeAdm(bid.adm);
  const size = resolvePlacementSize(
    {
      width: bid.w ?? options.width ?? 300,
      height: bid.h ?? options.height ?? 250,
    },
    options.placementKey
  );
  const adm = bid.adm ?? "";
  const directImage = /^https?:\/\/.+\.(png|jpe?g|gif|webp|avif)(\?.*)?$/i.test(adm)
    ? adm
    : null;
  const imageUrl = nativeAd.imageUrl ?? directImage;
  const clickUrl = bid.clickurl ?? nativeAd.clickUrl ?? null;
  const impressionUrls = [
    bid.nurl,
    bid.burl,
    ...nativeAd.impressionUrls,
    ...asArray(bid.ext?.imptrackers),
  ].filter(Boolean);
  const format = detectCreative({
    adm,
    imageUrl,
    videoUrl: nativeAd.videoUrl,
  });

  return {
    noBid: false,
    ad: {
      id: bid.id,
      campaignId: bid.cid ?? null,
      creativeId: bid.crid ?? null,
      format,
      width: size.width,
      height: size.height,
      maxWidth: size.maxWidth,
      maxHeight: size.maxHeight,
      adm,
      imageUrl,
      videoUrl: nativeAd.videoUrl,
      audioUrl: null,
      clickUrl,
      impressionUrls,
      price: bid.price ?? null,
      title: nativeAd.title,
    },
  };
}
