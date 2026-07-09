export function formatSeconds(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  if (mm === 0) return `${ss}s`;
  return `${mm}m ${String(ss).padStart(2, "0")}s`;
}

export function formatHoursRemaining(expiresAt) {
  if (!expiresAt) return "0 hours";
  const ms = new Date(expiresAt).getTime() - Date.now();
  if (ms <= 0) return "Expired";
  const hours = Math.ceil(ms / (1000 * 60 * 60));
  return `${hours} hour${hours === 1 ? "" : "s"}`;
}

export function formatCurrency(amountKES) {
  return `KES ${amountKES.toLocaleString("en-KE")}`;
}
