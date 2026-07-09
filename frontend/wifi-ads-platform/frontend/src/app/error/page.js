"use client";

import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Button from "@/components/Button";

export default function ErrorPage() {
  const router = useRouter();

  return (
    <>
      <Header title="Something went wrong" description="" />
      <div className="px-6 py-6 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-2xl">
          ⚠️
        </span>
        <h2 className="mt-4 text-lg font-bold text-ink">
          We couldn't complete that step
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Something interrupted your connection. Restart the journey and
          we'll get you back online.
        </p>

        <Button className="mt-5" onClick={() => router.push("/")}>
          Restart journey
        </Button>
      </div>
      <div className="px-6 pb-6">
        <Footer />
      </div>
    </>
  );
}
