import { buildBidRequest } from "@/lib/ssp/buildBidRequest";
import { normalizeBidResponse } from "@/lib/ssp/normalizeBid";

export async function requestDisplayBid(options = {}) {
  const bidUrl = process.env.SSP_BID_URL || "https://servicessp.safaricom.co.ke/openrtb2/bid";
  const bidRequest = buildBidRequest(options);

  if (!process.env.SSP_API_KEY) {
    return { noBid: true, reason: "missing_ssp_api_key", bidRequest };
  }
  if (!process.env.SSP_PUBLISHER_ID) {
    return { noBid: true, reason: "missing_ssp_publisher_id", bidRequest };
  }
  if (!process.env.SSP_SITE_APP_ID) {
    return { noBid: true, reason: "missing_ssp_site_app_id", bidRequest };
  }

  console.log("SSP bid request sent", {
    placementKey: bidRequest.imp[0].ext.zuree.placementKey,
    format: bidRequest.imp[0].ext.zuree.format,
    size: bidRequest.imp[0].ext.zuree.size,
    domain: bidRequest.site.domain,
  });

  const response = await fetch(bidUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-zuree-ssp-api-key": process.env.SSP_API_KEY,
    },
    body: JSON.stringify(bidRequest),
    cache: "no-store",
  });

  if (response.status === 204) {
    return {
      noBid: true,
      reason: response.headers.get("x-zuree-no-bid-reason") || "no_content",
      bidRequest,
    };
  }

  if (!response.ok) {
    return {
      noBid: true,
      reason: `http_${response.status}`,
      bidRequest,
    };
  }

  const raw = await response.json();

  console.log("SSP bid response received", {
    placementKey: bidRequest.imp[0].ext.zuree.placementKey,
    hasSeatBid: Boolean(raw?.seatbid?.[0]?.bid?.[0]),
  });

  return { noBid: false, raw, bidRequest };
}

export async function requestImageBid({ placementKey, adUnitId, sizes, floorPrice }) {
  const size = sizes?.[0] ?? { w: 300, h: 250 };
  const result = await requestDisplayBid({
    placementKey,
    adUnitId,
    floorPrice,
    width: size.w,
    height: size.h,
  });

  if (result.noBid) return result;

  const normalized = normalizeBidResponse(result.raw, {
    placementKey,
    width: size.w,
    height: size.h,
  });

  return {
    noBid: normalized.noBid,
    reason: normalized.reason,
    ad: normalized.ad,
    _rawAdm: normalized.ad?.adm,
  };
}
