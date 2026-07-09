"use client";

import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Button from "@/components/Button";

export default function OfflinePage() {
  const router = useRouter();

  return (
    <>
      <Header title="You're offline" description="" />
      <div className="px-6 py-6 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-2xl">
          📶
        </span>
        <h2 className="mt-4 text-lg font-bold text-ink">
          No internet connection
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Check that you're connected to Zuree_Fibre_Home, then try again.
        </p>

        <Button className="mt-5" onClick={() => router.push("/")}>
          Try again
        </Button>
      </div>
      <div className="px-6 pb-6">
        <Footer />
      </div>
    </>
  );
}
