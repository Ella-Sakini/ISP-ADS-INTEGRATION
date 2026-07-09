"use client";

import { formatSeconds } from "@/utils/formatters";

/**
 * Small pill timer, e.g. "Ad ends in 05s" shown on the sponsored-advert step.
 */
export default function CountdownTimer({ seconds, label = "Ad ends in" }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-navy/80 px-2 py-1 text-[11px] font-semibold text-white">
      {label} {formatSeconds(seconds)}
    </span>
  );
}
