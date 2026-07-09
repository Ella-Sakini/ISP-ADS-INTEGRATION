# FREE WIFI Portal (Next.js)

A captive-portal frontend with three flows:

- **`/`** — "Internet Expired" screen, watch an ad to get 30 minutes (redirects to your external ad-player, then to `/connected`)
- **`/connected`** — success screen after an ad, shows session time, lets you watch another ad or buy a package
- **`/refer`** — generates a personal referral link; friends who watch an ad through it earn you bonus minutes
- **`/pay`** — hourly / daily / weekly / monthly packages, paid via M-Pesa STK Push

## Setup

```bash
npm install
cp .env.example .env.local   # then fill in your values
npm run dev
```

Open http://localhost:3000

## What's wired up vs. what's a stub

**Working out of the box:**
- All four pages, styled to match your reference screenshot (dark gradient header, white body, progress bar, sponsored-ad box, success screen)
- Ad-player redirect flow (uses `NEXT_PUBLIC_AD_PLAYER_URL` + `return_url`, same pattern as your original `index.js`)
- Referral code generation + link sharing (WhatsApp/SMS) + reward crediting when the referred link's ad is redeemed
- M-Pesa STK Push request (`lib/mpesa.js`, `/api/mpesa/stkpush`) — real Daraja API call, just needs your credentials

**Stubbed — needs your specifics:**
- `lib/referral.js` uses an in-memory Map. Swap for a MySQL `referrals` table (same style as your Adorned by Nanaa admin panel) before deploying, since in-memory state resets on every serverless cold start.
- `/api/mpesa/callback` logs the confirmed payment but doesn't yet write to a database or grant a session — see the TODOs inside for where to hook in your `orders` table and router call.
- `/api/session/grant` is a placeholder for actually authorizing a MAC address on your router. Fill in the Mikrotik/UniFi/pfSense branch you're using.

## Notes

- The router (Mikrotik/UniFi/pfSense) typically appends the client's MAC address as a query param when it redirects a device to the captive portal, e.g. `/?mac=AA:BB:CC:DD:EE:FF`. `lib/referral.js` already reads this if present; use the same pattern in `/api/session/grant` calls.
- M-Pesa's callback URL must be a public HTTPS endpoint — Safaricom can't reach `localhost`. Use a Vercel preview deployment or ngrok while testing.
- Colors/branding live in `tailwind.config.js` (`brand.dark`, `brand.teal`, `brand.accent`, `brand.green`) if you want to adjust the palette.
