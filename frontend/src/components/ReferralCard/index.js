"use client";

import { useState } from "react";

export default function ReferralCard({ code, invitesNeeded = 3, rewardHours = 24 }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard unavailable — fail silently
    }
  };

  return (
    <div className="rounded-xl border border-dashed border-brand-teal/50 bg-brand-teal/5 p-4 text-center">
      <p className="text-xs font-semibold text-muted">Your referral code</p>
      <p className="mt-1 text-xl font-extrabold tracking-wide text-navy">
        {code}
      </p>
      <button
        onClick={handleCopy}
        className="mt-3 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-brand-teal shadow-sm"
      >
        {copied ? "Copied!" : "Copy code"}
      </button>
      <p className="mt-3 text-[11px] text-muted">
        Invite {invitesNeeded} friends to earn +{rewardHours} hours online.
      </p>
    </div>
  );
}
