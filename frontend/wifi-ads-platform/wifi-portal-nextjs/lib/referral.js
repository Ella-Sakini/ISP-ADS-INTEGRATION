// TODO: replace this in-memory store with your MySQL `referrals` table
// (mirrors the pattern you're already using in Adorned by Nanaa's
// admin panel — a simple table keyed by code works fine here too).
//
// Suggested schema:
//   referrals(code VARCHAR(10) PK, owner_mac VARCHAR(17), uses INT DEFAULT 0,
//             minutes_earned INT DEFAULT 0, created_at DATETIME)

const referralStore = globalThis.__referralStore || new Map();
globalThis.__referralStore = referralStore;

function randomCode(length = 6) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no ambiguous chars
  let code = '';
  for (let i = 0; i < length; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export function getOrCreateReferralCode(ownerMac) {
  for (const [code, entry] of referralStore.entries()) {
    if (entry.ownerMac === ownerMac) return code;
  }
  let code = randomCode();
  while (referralStore.has(code)) code = randomCode();
  referralStore.set(code, { ownerMac, uses: 0, minutesEarned: 0 });
  return code;
}

export function recordReferralUse(code, minutesToAward = 15) {
  const entry = referralStore.get(code);
  if (!entry) return null;
  entry.uses += 1;
  entry.minutesEarned += minutesToAward;
  return entry;
}

export function getReferralStats(code) {
  return referralStore.get(code) || null;
}
