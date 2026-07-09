export const CREATIVE_FORMATS = {
  HTML: "HTML",
  IMAGE: "IMAGE",
  VIDEO: "VIDEO",
  AUDIO: "AUDIO",
  UNKNOWN: "UNKNOWN",
};

export function detectCreative({ adm, imageUrl, videoUrl, audioUrl } = {}) {
  const creative = String(adm ?? "").trim();

  if (videoUrl || /<video|vast|<vast/i.test(creative)) return CREATIVE_FORMATS.VIDEO;
  if (audioUrl || /<audio/i.test(creative)) return CREATIVE_FORMATS.AUDIO;
  if (imageUrl || /^https?:\/\/.+\.(png|jpe?g|gif|webp|avif)(\?.*)?$/i.test(creative)) {
    return CREATIVE_FORMATS.IMAGE;
  }
  if (/<(iframe|script|div|a|img|ins|html|body)\b/i.test(creative)) {
    return CREATIVE_FORMATS.HTML;
  }

  return CREATIVE_FORMATS.UNKNOWN;
}
