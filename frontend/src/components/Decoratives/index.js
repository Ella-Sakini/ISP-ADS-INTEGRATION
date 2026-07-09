// Purely decorative inline SVGs — no props, no logic.
// Import { WifiWaves } and/or { BlobBackground } wherever you want them.

export function WifiWaves({ className = "" }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <circle cx="100" cy="20" r="4" fill="#14B8A6" />
      <path
        d="M80 20a28 28 0 0 1 28 28"
        stroke="#14B8A6"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="2"
        fill="none"
      />
      <path
        d="M70 20a38 38 0 0 1 38 38"
        stroke="#2563EB"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.3"
        fill="none"
      />
      <path
        d="M60 20a48 48 0 0 1 48 48"
        stroke="#14B8A6"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.15"
        fill="none"
      />
    </svg>
  );
}

export function BlobBackground({ className = "" }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <circle cx="40" cy="40" r="90" fill="#14B8A6" opacity="0.08" />
      <circle cx="380" cy="360" r="130" fill="#2563EB" opacity="0.06" />
      <circle cx="360" cy="60" r="50" fill="#16A34A" opacity="0.07" />
    </svg>
  );
}
