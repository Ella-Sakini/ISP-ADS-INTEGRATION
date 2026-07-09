"use client";

const VARIANTS = {
  primary:
    "bg-brand-green hover:bg-brand-greenDark text-white shadow-sm disabled:opacity-50 disabled:cursor-not-allowed",
  secondary:
    "bg-white border border-slate-200 text-ink hover:bg-slate-50 disabled:opacity-50",
  ghost: "bg-transparent text-brand-teal hover:underline",
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  loading = false,
  ...props
}) {
  return (
    <button
      className={`w-full inline-flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${VARIANTS[variant]} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
      ) : null}
      {children}
    </button>
  );
}
