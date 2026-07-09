"use client";

import Button from "@/components/Button";

const ICONS = {
  clock: "⏱",
  gift: "🎁",
  tag: "🏷",
};

export default function RewardCard({ reward, onRedeem, redeeming }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-teal/10 text-lg">
          {ICONS[reward.icon] ?? "✨"}
        </span>
        <div>
          <p className="text-sm font-bold text-ink">{reward.title}</p>
          <p className="text-xs text-muted">{reward.cost}</p>
        </div>
      </div>
      <Button
        variant="secondary"
        className="w-auto px-3 py-2 text-xs"
        loading={redeeming}
        onClick={() => onRedeem?.(reward)}
      >
        Redeem
      </Button>
    </div>
  );
}
