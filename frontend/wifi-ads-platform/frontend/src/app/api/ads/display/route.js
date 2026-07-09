import { requestDisplayBid } from "@/lib/ssp/bidClient";
import { normalizeBidResponse } from "@/lib/ssp/normalizeBid";

export const dynamic = "force-dynamic";

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  const protocol = req.headers.get("x-forwarded-proto") || "https";
  return requestDisplayAd({
    placementKey: searchParams.get("placementKey") || undefined,
    width: Number(searchParams.get("width")) || 300,
    height: Number(searchParams.get("height")) || 250,
    userAgent: req.headers.get("user-agent") || undefined,
    siteDomain: host || undefined,
    pageUrl: host ? `${protocol}://${host}/ads` : undefined,
  });
}

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  const protocol = req.headers.get("x-forwarded-proto") || "https";
  return requestDisplayAd({
    placementKey: body.placementKey,
    adUnitId: body.adUnitId,
    floorPrice: body.floorPrice,
    width: body.width ?? body.w ?? 300,
    height: body.height ?? body.h ?? 250,
    userAgent: req.headers.get("user-agent") || undefined,
    siteDomain: body.siteDomain || host || undefined,
    pageUrl: body.pageUrl || (host ? `${protocol}://${host}/ads` : undefined),
  });
}

async function requestDisplayAd(options) {
  try {
    const result = await requestDisplayBid(options);
    const bidRequest = result.bidRequest;

    if (result.noBid) {
      return Response.json({
        source: "house",
        noBid: true,
        reason: result.reason,
        placementKey: bidRequest.imp[0].ext.zuree.placementKey,
      });
    }

    const normalized = normalizeBidResponse(result.raw, {
      placementKey: bidRequest.imp[0].ext.zuree.placementKey,
      width: bidRequest.imp[0].ext.zuree.size.w,
      height: bidRequest.imp[0].ext.zuree.size.h,
    });

    console.log("SSP display response", {
      noBid: normalized.noBid,
      reason: normalized.reason,
      format: normalized.ad?.format,
      size: normalized.ad ? `${normalized.ad.width}x${normalized.ad.height}` : null,
    });

    if (normalized.noBid) {
      return Response.json({ source: "house", ...normalized });
    }

    return Response.json({ source: "ssp", ...normalized });
  } catch (err) {
    console.error("SSP display route error:", err);
    return Response.json({
      source: "house",
      noBid: true,
      reason: "internal_error",
    });
  }
}
