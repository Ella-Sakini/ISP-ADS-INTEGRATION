# Zuree Fibre — Wi-Fi Captive Portal

Next.js (App Router) implementation of the Zuree Fibre captive-portal flow,
styled to match the "How It Works" slide (navy header card, teal→blue step
progress, green CTAs).

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Flow

- `/` — Step 1 (select Wi-Fi network) → Step 2 (accept terms / enter password), both on the home page
- `/ads` — Step 3, sponsored advert (15s countdown, no-skip until done)
- `/success` — Step 4, access granted + session summary
- `/packages`, `/payment` — optional paid bundle path (M-Pesa mock)
- `/referral`, `/reward` — growth features (invite code, redeemable rewards)
- `/expired`, `/offline`, `/error` — state/edge-case pages

## Notes

- All `services/*.js` files are mocked with `setTimeout`-based fakes — swap
  the internals for real API calls (AdFlow, your auth backend, M-Pesa, etc.)
  without touching any components.
- Session state is kept in `sessionStorage` via `sessionService.js` /
  `SessionContext`.
- Body font falls back to system fonts since this sandbox has no network
  access to Google Fonts. To use Inter for real, either restore
  `next/font/google` in `src/app/layout.js` (needs network at build time) or
  self-host the font files.
- Tailwind tokens (`tailwind.config.js`) encode the brand palette pulled from
  the slide: `navy`, `brand.teal`, `brand.blue`, `brand.green`.
