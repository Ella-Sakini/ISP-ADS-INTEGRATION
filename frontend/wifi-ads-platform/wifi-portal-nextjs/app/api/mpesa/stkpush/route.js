import { NextResponse } from 'next/server';
import { stkPush } from '../../../../lib/mpesa';
import { getPackage } from '../../../../lib/packages';

export async function POST(req) {
  try {
    const { packageId, phone } = await req.json();

    const pkg = getPackage(packageId);
    if (!pkg) {
      return NextResponse.json({ error: 'Unknown package' }, { status: 400 });
    }
    if (!phone || !/^2547\d{8}$/.test(phone)) {
      return NextResponse.json(
        { error: 'Enter a valid phone number in 2547XXXXXXXX format' },
        { status: 400 }
      );
    }

    const result = await stkPush({
      phone,
      amount: pkg.price,
      accountRef: `FREEWIFI-${pkg.id.toUpperCase()}`,
      description: `Free WiFi ${pkg.label} package`,
    });

    // TODO: persist a pending order row here (mirrors the orders table
    // pattern you're already using for Adorned by Nanaa — track
    // CheckoutRequestID, phone, packageId, status='pending') so the
    // callback route below can mark it paid and trigger session grant.

    return NextResponse.json({
      ok: true,
      checkoutRequestId: result.CheckoutRequestID,
      merchantRequestId: result.MerchantRequestID,
    });
  } catch (err) {
    console.error('STK push error:', err?.response?.data || err.message);
    return NextResponse.json(
      { error: err?.response?.data?.errorMessage || err.message },
      { status: 500 }
    );
  }
}
