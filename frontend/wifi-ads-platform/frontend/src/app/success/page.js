"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import StepCard from "@/components/StepCard";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import { STEP_LABELS } from "@/utils/constants";
import { useSession } from "@/hooks/useSession";
import siteConfig from "@/config/siteConfig";

export default function SuccessPage() {
  const router = useRouter();
  const { session, startSession, clearSession } = useSession();

  useEffect(() => {
    if (!session) {
      startSession(siteConfig.sessionHours);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRestart = () => {
    clearSession();
    router.push("/");
  };

  return (
    <>
      <Header title="You're online" description="" />
      <StepCard
        stepNumber={4}
        stepLabel={STEP_LABELS.ACCESS_GRANTED}
        title={`You are connected for ${siteConfig.sessionHours} hours`}
        description="Your sponsored internet pass is active. You can now browse, stream and message until tomorrow."
      >
        <div className="flex justify-center">
          <span className="flex h-14 w-14 animate-popIn items-center justify-center rounded-full bg-brand-green text-2xl text-white">
            ✓
          </span>
        </div>

        <div className="mt-5 space-y-3 rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted">Session</span>
            <span className="text-sm font-bold text-ink">
              {siteConfig.sessionHours} hours
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted">Access</span>
            <span className="text-sm font-bold text-brand-green">Active</span>
          </div>
        </div>

        <Button className="mt-5" onClick={handleRestart}>
          Start journey again
        </Button>
      </StepCard>
      <div className="px-6 pb-6">
        <Footer />
      </div>
    </>
  );
}
