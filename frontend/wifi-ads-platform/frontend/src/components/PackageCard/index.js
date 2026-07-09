"use client";

import { formatCurrency } from "@/utils/formatters";
import Button from "@/components/Button";

export default function PackageCard({ pkg, selected, onSelect }) {
  return (
    <button
      onClick={() => onSelect?.(pkg)}
      className={`w-full rounded-xl border p-4 text-left transition-colors ${
        selected
          ? "border-brand-teal bg-brand-teal/5"
          : "border-slate-200 hover:border-slate-300"
      }`}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-ink">{pkg.name}</p>
        <p className="text-sm font-extrabold text-brand-blue">
          {formatCurrency(pkg.priceKES)}
        </p>
      </div>
      <p className="mt-1 text-xs text-muted">{pkg.description}</p>
      <p className="mt-2 text-[11px] font-semibold text-brand-teal">
        {pkg.durationLabel}
      </p>
    </button>
  );
}
