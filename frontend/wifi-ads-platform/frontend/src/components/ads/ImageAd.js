"use client";

import { openTrackedClick } from "@/lib/ssp/trackers";

export default function ImageAd({ ad }) {
  const image = (
    <img
      src={ad.imageUrl}
      alt={ad.title || "Sponsored advert"}
      className="block max-h-full max-w-full object-contain"
    />
  );

  if (!ad.clickUrl) return image;

  return (
    <button
      type="button"
      onClick={() => openTrackedClick(ad)}
      className="flex h-full w-full items-center justify-center"
      aria-label="Open sponsored advert"
    >
      {image}
    </button>
  );
}
