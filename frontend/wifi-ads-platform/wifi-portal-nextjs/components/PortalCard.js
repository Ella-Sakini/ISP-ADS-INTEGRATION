'use client';

export function ProgressBar({ step, totalSteps = 4 }) {
  return (
    <div className="flex gap-1 px-6 pb-4">
      {Array.from({ length: totalSteps }).map((_, i) => (
        <div
          key={i}
          className={`h-1.5 flex-1 rounded-full ${
            i < step ? 'bg-brand-accent' : 'bg-white/15'
          }`}
        />
      ))}
    </div>
  );
}

export default function PortalCard({
  step,
  totalSteps = 4,
  title,
  subtitle,
  stepLabel,
  children,
}) {
  return (
    <div className="w-full max-w-sm mx-auto rounded-2xl overflow-hidden shadow-xl bg-white">
      {/* Dark gradient header */}
      <div className="bg-brand-gradient text-white pt-6">
        <div className="flex items-center gap-2 px-6 mb-4">
          <div className="w-8 h-8 rounded-lg bg-brand-accent/20 border border-brand-accent/40 flex items-center justify-center text-brand-accent font-bold text-sm">
            📶
          </div>
          <span className="font-semibold tracking-wide">FREE WIFI</span>
        </div>

        <div className="px-6">
          <h1 className="text-xl font-bold leading-snug mb-1">{title}</h1>
          {subtitle && (
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              {subtitle}
            </p>
          )}
          <p className="text-[10px] uppercase tracking-wider text-slate-400 mb-3">
            Powered By Free WiFi
          </p>
        </div>

        <ProgressBar step={step} totalSteps={totalSteps} />
      </div>

      {/* White body */}
      <div className="px-6 py-6">
        {stepLabel && (
          <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-teal mb-3">
            {stepLabel}
          </p>
        )}
        {children}
      </div>
    </div>
  );
}
