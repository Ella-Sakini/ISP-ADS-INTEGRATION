"use client";

import { useEffect, useState } from "react";
import { useCountdown } from "@/hooks/useCountdown";
import CountdownTimer from "@/components/CountdownTimer";
import Button from "@/components/Button";

// ad shape (from GET /api/ads/next):
// { id, title, company, videoUrl, durationSeconds, rewardMinutes }
export default function AdPlayer({ ad, onStart, onComplete }) {
  const [started, setStarted] = useState(false);
  const { remaining, isDone } = useCountdown(ad?.durationSeconds ?? 15);

  useEffect(() => {
    if (ad?.id && !started) {
      onStart?.(ad.id);
      setStarted(true);
    }
  }, [ad, started, onStart]);

  if (!ad) return null;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between bg-brand-blue px-4 py-2">
        <span className="text-[11px] font-semibold text-white/80">
          Sponsored by {ad.company}
        </span>
        <CountdownTimer seconds={remaining} />
      </div>

      {ad.videoUrl ? (
        <video
          className="h-48 w-full bg-navy object-cover"
          src={ad.videoUrl}
          autoPlay
          muted
          playsInline
        />
      ) : (
        <div className="bg-gradient-to-br from-brand-blue to-navy px-4 py-6 text-white">
          <p className="text-lg font-extrabold leading-snug">{ad.title}</p>
        </div>
      )}

      <div className="p-3">
        <Button disabled={!isDone} onClick={() => onComplete?.(ad.id)}>
          {isDone ? `Claim +${ad.rewardMinutes} min` : "Please wait…"}
        </Button>
      </div>
    </div>
  );
}


