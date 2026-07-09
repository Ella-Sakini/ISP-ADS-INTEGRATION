// Central place for portal-wide config. Reads from env vars so you can
// point at different environments (local / Vercel preview / production)
// without touching code.

export const PORTAL_HOST =
  process.env.NEXT_PUBLIC_PORTAL_HOST || 'http://localhost:3000';

export const AD_PLAYER_BASE =
  process.env.NEXT_PUBLIC_AD_PLAYER_URL ||
  'https://ryanadsportal.vercel.app/ad-player';

// Builds a URL that sends the user to the external ad-player, which will
// redirect back to `returnPath` (relative, e.g. "/connected?minutes=30")
// once the ad finishes.
export function buildAdPlayerUrl(returnPath, placementId = 'wifi-portal') {
  const returnUrl = encodeURIComponent(`${PORTAL_HOST}${returnPath}`);
  return `${AD_PLAYER_BASE}?placement_id=${placementId}&return_url=${returnUrl}`;
}
