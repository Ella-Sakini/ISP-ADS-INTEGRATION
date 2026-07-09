"use client";

import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import { useSession } from "@/hooks/useSession";

export default function ExpiredPage() {
  const router = useRouter();
  const { clearSession } = useSession();

  const handleRestart = () => {
    clearSession();
    router.push("/");
  };

  return (
    <>
      <Header title="Your session has expired" description="" />
      <div className="px-6 py-6 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-2xl">
          ⏰
        </span>
        <h2 className="mt-4 text-lg font-bold text-ink">
          Your 24-hour access has ended
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Watch another short advert or choose a paid bundle to get back
          online.
        </p>

        <Button className="mt-5" onClick={handleRestart}>
          Watch an ad to reconnect
        </Button>
        <Button
          variant="secondary"
          className="mt-2.5"
          onClick={() => router.push("/packages")}
        >
          View paid bundles
        </Button>
      </div>
      <div className="px-6 pb-6">
        <Footer />
      </div>
    </>
  );
}
