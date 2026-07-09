import axios from 'axios';

// TODO: set these in your .env.local (see .env.example).
// Get them from https://developer.safaricom.co.ke — same credentials
// your existing PHP app already uses, if you're just porting the flow.
const {
  MPESA_ENV = 'sandbox', // 'sandbox' | 'production'
  MPESA_CONSUMER_KEY,
  MPESA_CONSUMER_SECRET,
  MPESA_SHORTCODE,
  MPESA_PASSKEY,
  MPESA_CALLBACK_URL,
} = process.env;

const BASE_URL =
  MPESA_ENV === 'production'
    ? 'https://api.safaricom.co.ke'
    : 'https://sandbox.safaricom.co.ke';

function timestamp() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return (
    d.getFullYear().toString() +
    pad(d.getMonth() + 1) +
    pad(d.getDate()) +
    pad(d.getHours()) +
    pad(d.getMinutes()) +
    pad(d.getSeconds())
  );
}

async function getAccessToken() {
  const auth = Buffer.from(
    `${MPESA_CONSUMER_KEY}:${MPESA_CONSUMER_SECRET}`
  ).toString('base64');

  const res = await axios.get(
    `${BASE_URL}/oauth/v1/generate?grant_type=client_credentials`,
    { headers: { Authorization: `Basic ${auth}` } }
  );

  return res.data.access_token;
}

/**
 * Triggers an STK Push (Lipa Na M-Pesa Online) prompt on the customer's
 * phone. `phone` must be in 2547XXXXXXXX format. `accountRef` is what
 * shows up on the customer's M-Pesa statement (e.g. "FREEWIFI-DAILY").
 */
export async function stkPush({ phone, amount, accountRef, description }) {
  if (!MPESA_CONSUMER_KEY || !MPESA_CONSUMER_SECRET) {
    throw new Error(
      'M-Pesa credentials are not configured. Set MPESA_CONSUMER_KEY / MPESA_CONSUMER_SECRET in .env.local'
    );
  }

  const token = await getAccessToken();
  const ts = timestamp();
  const password = Buffer.from(
    `${MPESA_SHORTCODE}${MPESA_PASSKEY}${ts}`
  ).toString('base64');

  const res = await axios.post(
    `${BASE_URL}/mpesa/stkpush/v1/processrequest`,
    {
      BusinessShortCode: MPESA_SHORTCODE,
      Password: password,
      Timestamp: ts,
      TransactionType: 'CustomerPayBillOnline',
      Amount: amount,
      PartyA: phone,
      PartyB: MPESA_SHORTCODE,
      PhoneNumber: phone,
      CallBackURL: MPESA_CALLBACK_URL,
      AccountReference: accountRef,
      TransactionDesc: description || 'Free WiFi subscription',
    },
    { headers: { Authorization: `Bearer ${token}` } }
  );

  return res.data; // includes CheckoutRequestID, MerchantRequestID
}
