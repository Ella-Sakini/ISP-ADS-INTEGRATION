import { BlobBackground } from "@/components/Decoratives";

export default function StepCard({ title, description, children }) {
  return (
    <div className="relative overflow-hidden px-6 py-6">
      <BlobBackground className="absolute inset-0 h-full w-full" />

      <div className="relative">
        <h2 className="text-lg font-bold text-ink">{title}</h2>
        {description ? (
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            {description}
          </p>
        ) : null}

        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}
