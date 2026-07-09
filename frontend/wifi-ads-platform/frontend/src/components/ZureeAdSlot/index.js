"use client";

import { useEffect, useState } from "react";
import { useCountdown } from "@/hooks/useCountdown";
import CountdownTimer from "@/components/CountdownTimer";
import Button from "@/components/Button";
import AdRenderer from "@/components/ads/AdRenderer";
import { adsService } from "@/services/adsService";

export function ZureeAdSlot({ durationSeconds = 15, rewardMinutes, onComplete }) {
  const [adState, setAdState] = useState("loading"); // loading | filled | nofill | error
  const [ad, setAd] = useState(null);
  const { remaining, isDone } = useCountdown(durationSeconds, {
    running: adState !== "loading",
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadDisplayAd() {
      setAdState("loading");
      setAd(null);

      try {
        const result = await adsService.fetchAd({ signal: controller.signal });
        if (controller.signal.aborted) return;

        console.log("Ad filled", {
          id: result.id,
          format: result.format,
          size: `${result.width}x${result.height}`,
        });
        setAd(result);
        setAdState("filled");
      } catch (err) {
        if (controller.signal.aborted) return;
        const reason = err.reason || err.message || "unknown_error";
        console.error("Ad load failed", {
          reason,
          placementKey: err.placementKey || "zuree_native_feed",
        });
        setAdState(err.noBid ? "nofill" : "error");
      }
    }

    loadDisplayAd();

    return () => controller.abort();
  }, []);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between bg-brand-blue px-4 py-2">
        <span className="text-[11px] font-semibold text-white/80">Sponsored</span>
        <CountdownTimer seconds={remaining} />
      </div>

      <div
        className="mx-auto flex h-[250px] w-[300px] items-center justify-center overflow-hidden bg-white"
      >
        {adState === "loading" && <span className="text-sm text-slate-400">Loading ad…</span>}
        {adState === "filled" && <AdRenderer ad={ad} />}
        {(adState === "nofill" || adState === "error") && (
          <span className="px-4 text-center text-sm text-slate-400">Zuree Kenya</span>
        )}
      </div>

      <div className="p-3">
        <Button disabled={!isDone} onClick={() => onComplete?.()}>
          {isDone ? `Claim +${rewardMinutes ?? 0} min` : "Please wait…"}
        </Button>
      </div>
    </div>
  );
}
