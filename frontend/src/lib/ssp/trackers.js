export function fireTrackers(urls = []) {
  urls.filter(Boolean).forEach((url) => {
    try {
      fetch(url, { mode: "no-cors", keepalive: true }).catch(() => {});
    } catch {
      const pixel = new Image();
      pixel.referrerPolicy = "no-referrer-when-downgrade";
      pixel.src = url;
    }
  });
}

export function openTrackedClick(ad) {
  if (!ad?.clickUrl) return;
  window.open(ad.clickUrl, "_blank", "noopener,noreferrer");
}
