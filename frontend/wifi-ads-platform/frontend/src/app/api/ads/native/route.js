import { requestImageBid } from "@/lib/ssp/bidClient";

export async function POST(req) {
  try {
    const { placementKey, adUnitId, sizes, floorPrice } = await req.json();
    const result = await requestImageBid({ placementKey, adUnitId, sizes, floorPrice });

    if (result.noBid) {
      console.log("SSP no-bid:", result.reason);
      return Response.json({ source: "house", noBidReason: result.reason });
    }

    return Response.json({
      source: "ssp",
      ad: result.ad,
      _debugRawAdm: result._rawAdm, // TEMPORARY — remove once image parsing is confirmed working
    });
  } catch (err) {
    console.error("SSP route error:", err);
    return Response.json({ source: "house", noBidReason: "internal_error" });
  }
}
