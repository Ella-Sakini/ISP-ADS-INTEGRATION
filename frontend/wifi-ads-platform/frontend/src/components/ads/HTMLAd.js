"use client";

export default function HTMLAd({ ad }) {
  return (
    <iframe
      title="Sponsored advert"
      srcDoc={ad.adm}
      sandbox="allow-popups allow-popups-to-escape-sandbox allow-scripts allow-same-origin"
      className="h-full w-full border-0"
      style={{ maxWidth: ad.maxWidth, maxHeight: ad.maxHeight }}
    />
  );
}
