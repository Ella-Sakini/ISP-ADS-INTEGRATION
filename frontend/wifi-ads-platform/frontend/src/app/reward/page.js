"use client";

import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Button from "@/components/Button";

export default function RewardPage() {
  const router = useRouter();

  // Later this can come from your backend
  const reward = {
    minutes: 30,
  };

  return (
    <>
      <Header
        title="Reward Earned"
        description="Your internet reward is ready."
      />

      <div className="px-6 py-8">
        <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center shadow-sm">
          <div className="text-6xl">🎉</div>

          <h2 className="mt-4 text-2xl font-bold text-slate-800">
            Congratulations!
          </h2>

          <p className="mt-4 text-slate-600">
            You have earned
          </p>

          <p className="mt-3 text-4xl font-extrabold text-brand-green">
            {reward.minutes} Minutes
          </p>

          <p className="mt-2 text-slate-700">
            of Free Internet Access
          </p>

          <div className="mt-8 space-y-3">
            <Button
              onClick={() => router.push("/ads")}
            >
              Watch Another Ad
            </Button>

            <Button
              variant="secondary"
              onClick={() => {
                // TODO:
                // Call backend endpoint to authorize internet access.
                alert("Internet authorization will be connected to the backend.");
              }}
            >
              Connect to Internet
            </Button>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6">
        <Footer />
      </div>
    </>
  );
}
