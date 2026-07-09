"use client";

import { useEffect, useRef } from "react";
import { fireTrackers } from "@/lib/ssp/trackers";
import AudioAd from "@/components/ads/AudioAd";
import HTMLAd from "@/components/ads/HTMLAd";
import ImageAd from "@/components/ads/ImageAd";
import VideoAd from "@/components/ads/VideoAd";

export default function AdRenderer({ ad }) {
  const trackedRef = useRef(false);

  useEffect(() => {
    if (!ad || trackedRef.current) return;
    trackedRef.current = true;
    fireTrackers(ad.impressionUrls);
    console.log("Ad impression fired", { id: ad.id, format: ad.format });
  }, [ad]);

  if (!ad) return null;

  switch (ad.format) {
    case "HTML":
      return <HTMLAd ad={ad} />;
    case "IMAGE":
      return <ImageAd ad={ad} />;
    case "VIDEO":
      return <VideoAd ad={ad} />;
    case "AUDIO":
      return <AudioAd ad={ad} />;
    default:
      return <span className="text-sm text-slate-400">Ad unavailable</span>;
  }
}
