'use client';

/**
 * Sponsored ad preview box. Clicking the CTA sends the user out to the
 * external ad-player (ryanadsportal.vercel.app), same as the original
 * Express portal. The ad-player redirects back to `returnUrl` once the
 * ad finishes, which is how /connected gets its minutes.
 */
export default function SponsoredAdBox({ adPlayerUrl, ctaLabel }) {
  return (
    <div className="rounded-xl bg-sky-50 border border-sky-100 p-4">
      <span className="text-[11px] font-semibold text-sky-700 uppercase tracking-wide">
        Sponsored Advert
      </span>

      <h3 className="font-bold text-slate-800 mt-2 mb-1">
        Enjoy this offer while we connect you
      </h3>
      <p className="text-xs text-slate-500 mb-4">
        Free internet access for our WiFi customers, powered by sponsored
        brand experiences.
      </p>

      <a
        href={adPlayerUrl}
        className="block w-full text-center py-3 rounded-lg bg-brand-teal text-white font-semibold text-sm hover:opacity-90 transition"
      >
        {ctaLabel || '▶  Watch Ad — Get Free Internet'}
      </a>
    </div>
  );
}
