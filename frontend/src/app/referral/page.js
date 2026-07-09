"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StepCard from "@/components/StepCard";
import Button from "@/components/Button";
import Modal from "@/components/Modal";
import { referralService } from "@/services/referralService";
import { STEP_LABELS } from "@/utils/constants";
import { useUser } from "@/context/UserContext";

// The friend's ad has a fixed watch time before "Claim" is even
// clickable, so polling immediately just burns requests on guaranteed
// "pending" responses. Wait this long before the first check.
const INITIAL_POLL_DELAY_MS = 12000;
// Then check less often than before (was every 3s).
const POLL_INTERVAL_MS = 6000;

export default function ReferralPage() {
  const router = useRouter();
  const { user, loading: userLoading } = useUser();
  const [referral, setReferral] = useState(null);
  const [copied, setCopied] = useState("");
  const [waiting, setWaiting] = useState(false);
  const [verified, setVerified] = useState(false);
  const pollRef = useRef(null);
  const delayRef = useRef(null);

  useEffect(() => () => {
    clearInterval(pollRef.current);
    clearTimeout(delayRef.current);
  }, []);

  const handleGenerate = async () => {
    if (!user?.userId) return;

    const result = await referralService.createReferral(user.userId);

    const link =
      result.link ??
      `${window.location.origin}/referral?code=${result.code}`;

    setReferral({
      ...result,
      link,
    });
  };

  const handleShare = async () => {
    if (!referral?.link) return;

    try {
      if (navigator.share) {
        await navigator.share({
          title: "Free WiFi Referral",
          text: "Open my referral link and watch an advert — it only takes a minute and helps me get free internet!",
          url: referral.link,
        });
      } else {
        await navigator.clipboard.writeText(referral.link);
        setCopied("link");
        setTimeout(() => setCopied(""), 1500);
      }

      startWaiting();
    } catch {
      // User cancelled sharing
    }
  };

  const checkStatus = async () => {
    const { status } = await referralService.checkReferralStatus(referral.code);

    if (status === "verified") {
      clearInterval(pollRef.current);

      setVerified(true);

      setTimeout(() => {
        setWaiting(false);
        router.push("/reward?source=referral&minutes=30");
      }, 1500);
    }
  };

  const startWaiting = () => {
    if (waiting) return;

    setWaiting(true);
    setVerified(false);

    // Skip straight to interval polling if this is a re-open of the
    // modal after the delay already elapsed once before.
    delayRef.current = setTimeout(() => {
      checkStatus();
      pollRef.current = setInterval(checkStatus, POLL_INTERVAL_MS);
    }, INITIAL_POLL_DELAY_MS);
  };

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      // clipboard unavailable — ignore
    }
  };

  return (
    <>
      <Header
        title="Refer a friend"
        description="Invite a friend to watch an advert for you — once it's done, you'll earn free internet."
      />
      <StepCard
        stepNumber={referral ? 2 : 1}
        totalSteps={3}
        stepLabel={referral ? STEP_LABELS.REFERRAL_WAIT : STEP_LABELS.REFERRAL_GENERATE}
        title={
          referral
            ? "Share your referral link"
            : "Generate your referral link"
        }
        description={
          referral
            ? "Share the link below. If your friend can't open it, they can use the referral code instead."
            : "Generate a unique referral link to invite your friends."
        }
      >
        {!referral ? (
          <Button onClick={handleGenerate} disabled={userLoading}>
            Generate Referral Link
          </Button>
        ) : (
          <div className="space-y-6">

            {/* Referral Link */}
            <div className="rounded-2xl border border-brand-teal/30 bg-brand-teal/5 p-5">

              <h3 className="text-lg font-bold text-navy">
                Share your referral link
              </h3>

              <p className="mt-2 text-sm text-muted">
                Send this link to your friend. Once they open it and finish watching
                the advert on your behalf, you'll receive free internet.
              </p>

              <div className="mt-4 rounded-xl border bg-white p-4 break-all text-sm text-brand-teal">
                {referral.link}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">

                <Button onClick={handleShare}>
                  Share Link
                </Button>

                <Button
                  variant="secondary"
                  onClick={() => handleCopy(referral.link, "link")}
                >
                  {copied === "link"
                    ? "Copied!"
                    : "Copy Link"}
                </Button>

              </div>

              <Button
                className="mt-3 w-full"
                variant="secondary"
                onClick={startWaiting}
              >
                I'm waiting for my friend
              </Button>

            </div>

            {/* Divider */}

            <div className="border-t pt-5">

              <p className="text-center text-sm font-semibold text-navy">
                Need the code instead?
              </p>

              <div className="mt-4 rounded-xl border border-dashed border-brand-teal/40 p-5 text-center">

                <p className="text-3xl font-extrabold tracking-widest text-brand-teal">
                  {referral.code}
                </p>

                <p className="mt-2 text-xs text-muted">
                  If your friend can't open the link, they can enter this code manually.
                </p>

                <button
                  onClick={() => handleCopy(referral.code, "code")}
                  className="mt-4 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white"
                >
                  {copied === "code"
                    ? "Copied!"
                    : "Copy Code"}
                </button>

              </div>

            </div>

          </div>
        )}
      </StepCard>
      <div className="px-6 pb-6">
        <Footer />
      </div>

      <Modal
        open={waiting}
        onClose={() => setWaiting(false)}
        title={verified ? "Verified" : "Waiting for your friend"}
      >
        {verified ? (
          <div className="flex flex-col items-center py-2 text-center">
            <span className="flex h-12 w-12 animate-popIn items-center justify-center rounded-full bg-brand-green text-xl text-white">
              ✓
            </span>
            <p className="mt-3 text-sm font-semibold text-ink">
              Advert verified — redirecting…
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center py-2 text-center">
            <span className="h-8 w-8 animate-spin rounded-full border-2 border-brand-teal/30 border-t-brand-teal" />
            <p className="mt-3 text-sm text-muted">
              We'll notify you as soon as your friend finishes watching the advert.
            </p>
          </div>
        )}
      </Modal>
    </>
  );
}