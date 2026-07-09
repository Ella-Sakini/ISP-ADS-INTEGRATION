import siteConfig from "@/config/siteConfig";

/**
 * Segmented step indicator matching the Zuree portal header —
 * one pill per step, filled teal→blue up to the current step.
 */
export default function ProgressBar({ currentStep = 1 }) {
  const totalSteps = siteConfig.steps.length;

  return (
    <div className="flex gap-1.5">
      {Array.from({ length: totalSteps }).map((_, i) => {
        const stepNum = i + 1;
        const filled = stepNum <= currentStep;
        return (
          <span
            key={stepNum}
            className={`h-1.5 flex-1 rounded-full ${
              filled
                ? "bg-gradient-to-r from-brand-teal to-brand-blue"
                : "bg-slate-200"
            }`}
          />
        );
      })}
    </div>
  );
}
