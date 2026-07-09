'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import PortalCard from '../../components/PortalCard';

export default function ReferPage() {
  const [link, setLink] = useState('');
  const [stats, setStats] = useState(null);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/referral')
      .then((res) => res.json())
      .then((data) => {
        setLink(data.referralUrl);
        setStats(data.stats);
      })
      .finally(() => setLoading(false));
  }, []);

  const copyLink = async () => {
    if (!link) return;
    await navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const whatsappHref = link
    ? `https://wa.me/?text=${encodeURIComponent(
        `Get free WiFi by watching a quick ad 👉 ${link}`
      )}`
    : '#';

  const smsHref = link
    ? `sms:?body=${encodeURIComponent(
        `Get free WiFi by watching a quick ad: ${link}`
      )}`
    : '#';

  return (
    <main className="portal-shell">
      <PortalCard
        step={2}
        title="Invite friends, earn free minutes"
        subtitle="Share your link — every friend who watches an ad through it earns you bonus browsing time."
        stepLabel="Referral Program"
      >
        {loading ? (
          <p className="text-sm text-slate-400 text-center py-6">
            Generating your link…
          </p>
        ) : (
          <>
            <div className="rounded-xl bg-slate-50 border border-slate-100 p-3 mb-4">
              <p className="text-[11px] text-slate-400 mb-1">Your referral link</p>
              <p className="text-sm font-mono text-slate-700 break-all">
                {link}
              </p>
            </div>

            <button
              onClick={copyLink}
              className="w-full py-3 rounded-lg bg-brand-teal text-white font-semibold text-sm mb-2 hover:opacity-90 transition"
            >
              {copied ? '✓ Copied!' : '📋 Copy Link'}
            </button>

            <div className="grid grid-cols-2 gap-2 mb-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="py-3 rounded-lg bg-green-50 text-green-700 font-semibold text-sm text-center hover:bg-green-100 transition"
              >
                WhatsApp
              </a>
              <a
                href={smsHref}
                className="py-3 rounded-lg bg-slate-100 text-slate-700 font-semibold text-sm text-center hover:bg-slate-200 transition"
              >
                SMS
              </a>
            </div>

            {stats && (
              <div className="rounded-xl bg-sky-50 border border-sky-100 p-3 text-sm flex justify-between mb-4">
                <span className="text-slate-500">Friends referred</span>
                <span className="font-semibold text-slate-800">{stats.uses}</span>
              </div>
            )}
          </>
        )}

        <Link
          href="/"
          className="block w-full text-center py-3 rounded-lg border border-slate-200 text-slate-600 font-semibold text-sm hover:bg-slate-50 transition"
        >
          ← Back to portal
        </Link>
      </PortalCard>
    </main>
  );
}
