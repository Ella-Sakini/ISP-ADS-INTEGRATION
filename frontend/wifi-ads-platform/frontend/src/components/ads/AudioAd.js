"use client";

export default function AudioAd({ ad }) {
  return (
    <div className="flex h-full w-full items-center justify-center p-4">
      <audio src={ad.audioUrl} controls autoPlay />
    </div>
  );
}
