"use client";

export default function VideoAd({ ad }) {
  return (
    <video
      src={ad.videoUrl}
      className="h-full w-full bg-black object-contain"
      autoPlay
      muted
      playsInline
      controls
    />
  );
}
