import { NextResponse } from 'next/server';

/**
 * Grants internet access to a specific device on the router.
 * This is the piece that's specific to your hotspot hardware — fill in
 * whichever branch matches your setup (you mentioned Mikrotik, UniFi,
 * and pfSense as targets).
 *
 * Mikrotik: use RouterOS API (e.g. 'routeros-client' npm package) to add
 *   the MAC to the "authorized" address-list or walled-garden bypass.
 * UniFi: use the UniFi Controller API (POST /api/s/{site}/cmd/stamgr,
 *   cmd: 'authorize-guest', mac, minutes).
 * pfSense: use the pfSense API package, or its captive portal
 *   XML-RPC/REST endpoint to add the MAC to the allowed list.
 */
async function grantOnRouter({ mac, minutes }) {
  // TODO: implement the branch for your actual router platform.
  console.log(`[stub] Granting ${minutes} minutes to MAC ${mac}`);
  return { ok: true };
}

export async function POST(req) {
  const { mac, minutes } = await req.json();

  if (!mac || !minutes) {
    return NextResponse.json(
      { error: 'mac and minutes are required' },
      { status: 400 }
    );
  }

  try {
    await grantOnRouter({ mac, minutes });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Router grant failed:', err.message);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
