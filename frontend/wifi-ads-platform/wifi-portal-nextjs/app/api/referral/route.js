import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getOrCreateReferralCode, getReferralStats } from '../../../lib/referral';
import { PORTAL_HOST } from '../../../lib/config';

// Most router captive-portal redirects (Mikrotik, UniFi, pfSense) append
// the client's MAC address as a query param, e.g. ?mac=AA:BB:CC:DD:EE:FF
// Fall back to a random cookie-based ID for devices/browsers testing
// this outside the actual hotspot network.
function resolveClientId(req) {
  const macFromQuery = req.nextUrl.searchParams.get('mac');
  if (macFromQuery) return macFromQuery.toUpperCase();

  const jar = cookies();
  let cid = jar.get('portal_cid')?.value;
  if (!cid) {
    cid = 'DEV-' + Math.random().toString(36).slice(2, 10).toUpperCase();
  }
  return cid;
}

export async function GET(req) {
  const clientId = resolveClientId(req);
  const code = getOrCreateReferralCode(clientId);
  const stats = getReferralStats(code);

  const referralUrl = `${PORTAL_HOST}/?ref=${code}`;

  const res = NextResponse.json({ code, referralUrl, stats });

  // Persist a dev-mode client id so refreshing the page returns the same code
  if (clientId.startsWith('DEV-')) {
    res.cookies.set('portal_cid', clientId, {
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 365,
    });
  }

  return res;
}
