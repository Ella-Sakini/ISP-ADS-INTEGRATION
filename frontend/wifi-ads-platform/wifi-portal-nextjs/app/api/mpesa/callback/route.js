import { NextResponse } from 'next/server';

// Safaricom calls this URL after the customer completes (or cancels/fails)
// the STK push prompt. Set MPESA_CALLBACK_URL in your env to point here,
// e.g. https://your-portal.vercel.app/api/mpesa/callback
//
// This route MUST be publicly reachable over HTTPS — Safaricom cannot
// call localhost, so use ngrok or a Vercel preview URL while testing.

export async function POST(req) {
  const body = await req.json();

  const callback = body?.Body?.stkCallback;
  if (!callback) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const { ResultCode, CheckoutRequestID, CallbackMetadata } = callback;

  if (ResultCode === 0) {
    const items = CallbackMetadata?.Item || [];
    const get = (name) => items.find((i) => i.Name === name)?.Value;

    const amount = get('Amount');
    const mpesaReceipt = get('MpesaReceiptNumber');
    const phone = get('PhoneNumber');

    // TODO:
    // 1. Look up the pending order by CheckoutRequestID (in your MySQL
    //    orders table, same pattern as Adorned by Nanaa's payment-code
    //    tracking) and mark it 'paid', storing mpesaReceipt.
    // 2. Grant the session: call your router integration (Mikrotik/UniFi/
    //    pfSense API) to authorize this device's MAC for the package's
    //    duration — see lib/session or your existing renewal logic.

    console.log('M-Pesa payment confirmed', {
      CheckoutRequestID,
      amount,
      mpesaReceipt,
      phone,
    });
  } else {
    // Payment cancelled or failed — mark the order as failed.
    console.log('M-Pesa payment not completed', {
      CheckoutRequestID,
      ResultCode,
      resultDesc: callback.ResultDesc,
    });
  }

  // Safaricom just needs a 200 response acknowledging receipt.
  return NextResponse.json({ ResultCode: 0, ResultDesc: 'Accepted' });
}
