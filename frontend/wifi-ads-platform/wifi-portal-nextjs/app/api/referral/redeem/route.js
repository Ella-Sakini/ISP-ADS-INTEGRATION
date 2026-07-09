import { NextResponse } from 'next/server';
import { recordReferralUse } from '../../../../lib/referral';

export async function POST(req) {
  const { code } = await req.json();
  if (!code) {
    return NextResponse.json({ error: 'Missing code' }, { status: 400 });
  }

  const entry = recordReferralUse(code, 15); // referrer earns 15 min per referral
  if (!entry) {
    return NextResponse.json({ error: 'Invalid code' }, { status: 404 });
  }

  return NextResponse.json({ ok: true, entry });
}
