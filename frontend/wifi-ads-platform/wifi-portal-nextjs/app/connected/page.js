import Link from 'next/link';
import PortalCard from '../../components/PortalCard';
import { buildAdPlayerUrl } from '../../lib/config';
import { recordReferralUse } from '../../lib/referral';

export default function ConnectedPage({ searchParams }) {
  const minutes = parseInt(searchParams?.minutes) || 30;
  const nextMinutes = minutes + 30;
  const hours = (minutes / 60).toFixed(1);
  const ref = searchParams?.ref;

  // Award the referrer once, server-side, the first time this page
  // renders for a redeemed ad. (In production, dedupe this against the
  // viewer's session/MAC so repeated visits don't double-award.)
  if (ref) {
    recordReferralUse(ref, 15);
  }

  const nextReturnPath = ref
    ? `/connected?minutes=${nextMinutes}&ref=${ref}`
    : `/connected?minutes=${nextMinutes}`;
  const nextAdUrl = buildAdPlayerUrl(nextReturnPath);

  return (
    <main className="portal-shell">
      <PortalCard
        step={4}
        title="You are now online"
        subtitle="Your sponsored internet pass is active. You can browse, stream and message until it expires."
        stepLabel="Access Granted"
      >
        <div className="flex flex-col items-center text-center mb-5">
          <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mb-3">
            <span className="text-brand-green text-2xl">✓</span>
          </div>
          <p className="text-sm text-slate-600">
            You're connected for
          </p>
          <p className="text-3xl font-bold text-brand-teal">
            {minutes} min{' '}
            <span className="text-base font-medium text-slate-400">
              (~{hours}h)
            </span>
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-100 p-4 mb-4 text-sm">
          <div className="flex justify-between mb-1">
            <span className="text-slate-500">Session</span>
            <span className="font-semibold text-slate-800">{minutes} minutes</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Access</span>
            <span className="font-semibold text-brand-green">Active</span>
          </div>
        </div>

        <a
          href="https://www.google.com"
          className="block w-full text-center py-3 rounded-lg bg-brand-teal text-white font-semibold text-sm mb-2 hover:opacity-90 transition"
        >
          Browse the Internet
        </a>
        <a
          href={nextAdUrl}
          className="block w-full text-center py-3 rounded-lg bg-slate-100 text-slate-700 font-semibold text-sm mb-2 hover:bg-slate-200 transition"
        >
          ▶  Watch Another Ad (+30 min → {nextMinutes} total)
        </a>
        <Link
          href="/pay"
          className="block w-full text-center py-3 rounded-lg border border-brand-teal text-brand-teal font-semibold text-sm hover:bg-slate-50 transition"
        >
          Skip ads — buy a package
        </Link>
      </PortalCard>
    </main>
  );
}
