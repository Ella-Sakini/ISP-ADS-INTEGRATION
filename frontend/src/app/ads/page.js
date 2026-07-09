"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import StepCard from "@/components/StepCard";
import Footer from "@/components/Footer";
import { ZureeAdSlot } from "@/components/ZureeAdSlot";
import { STEP_LABELS } from "@/utils/constants";
import { referralService } from "@/services/referralService";
import { useUser } from "@/context/UserContext";

function AdsFlow() {
  const router = useRouter();
  const params = useSearchParams();
  const refCode = params.get("ref");
  const { user, loading: userLoading, refreshMinutes } = useUser();
  const [linked, setLinked] = useState(false);

  useEffect(() => {
    if (refCode && user?.userId && !linked) {
      referralService
        .redeemReferral({ referredUserId: user.userId, referralCode: refCode })
        .finally(() => setLinked(true));
    }
  }, [refCode, user, linked]);

  const REWARD_MINUTES = 30;

  const handleComplete = async () => {
    if (refCode) {
      // This call was missing — without it the backend never learns the
      // referred friend actually finished watching, so the referrer's
      // reward never gets credited and their poll never sees "verified".
      if (user?.userId) {
        try {
          await referralService.completeReferralAd({
            referredUserId: user.userId,
            referralCode: refCode,
          });
        } catch {
          // Non-blocking: still route to the reward screen even if this
          // fails, matching the original behavior — but the call above
          // is what makes the referrer's reward actually land.
        }
      }
      router.push(`/reward?source=referral&minutes=0&for=referrer`);
    } else {
      if (user?.userId) {
        refreshMinutes((user.availableMinutes ?? 0) + REWARD_MINUTES);
      }
      router.push(`/reward?source=ad&minutes=${REWARD_MINUTES}&for=self`);
    }
  };

  return (
    <>
      <Header
        title={refCode ? "Watch this advert for your friend" : "Watch an advert"}
        description={
          refCode
            ? "Finish the advert below to verify the referral. Your friend will get the free internet once you're done."
            : "Finish the advert below to earn your free browsing time."
        }
      />
      <StepCard
        stepNumber={1}
        totalSteps={2}
        stepLabel={STEP_LABELS.AD_WATCH}
        title="Enjoy this offer while we connect you"
        description="Your reward unlocks automatically once the advert finishes."
      >
        {userLoading ? (
          <div className="h-40 animate-pulse rounded-xl bg-slate-100" />
        ) : (
          <ZureeAdSlot
            durationSeconds={15}
            rewardMinutes={REWARD_MINUTES}
            onComplete={handleComplete}
          />
        )}
      </StepCard>
      <div className="px-6 pb-6">
        <Footer />
      </div>
    </>
  );
}

export default function AdsPage() {
  return (
    <Suspense fallback={null}>
      <AdsFlow />
    </Suspense>
  );
}