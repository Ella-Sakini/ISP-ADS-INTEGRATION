"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Button from "@/components/Button";

export default function InviteSuccessPage() {
  return (
    <>
      <Header
        title="Thank You!"
        description="You've successfully helped your friend."
      />

      <div className="px-6 py-8">
        <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center shadow-sm">

          <div className="text-6xl">
            🎉
          </div>

          <h2 className="mt-4 text-2xl font-bold">
            Success!
          </h2>

          <p className="mt-5 text-slate-700">
            Your friend has successfully earned
          </p>

          <p className="mt-3 text-4xl font-extrabold text-brand-green">
            30 Minutes
          </p>

          <p className="mt-2 text-slate-700">
            of free internet.
          </p>

          <p className="mt-6 text-slate-500">
            Thank you for helping them by watching the advert.
          </p>

          <Button
            className="mt-8"
            onClick={() => window.close()}
          >
            Finish
          </Button>

        </div>
      </div>

      <Footer />
    </>
  );
}