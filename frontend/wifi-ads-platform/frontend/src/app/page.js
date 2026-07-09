"use client";

import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import StepCard from "@/components/StepCard";
import Footer from "@/components/Footer";

export default function HomePage() {
  const router = useRouter();

  const options = [
    {
      title: "Packages",
      description:
        "Purchase hourly or daily internet packages for uninterrupted access.",
      path: "/packages",
      color:
        "from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600",
    },
    {
      title: "Watch Ads for Free Wi-Fi",
      description:
        "Watch a sponsored advert and receive free internet access instantly.",
      path: "/ads",
      color:
        "from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700",
    },
    {
      title: "Referral",
      description:
        "Invite a friend to watch an advert and earn additional free internet.",
      path: "/referral",
      color:
        "from-purple-500 to-violet-600 hover:from-purple-600 hover:to-violet-700",
    },
  ];

  return (
    <>
      <Header />

      <StepCard
        stepNumber={1}
        stepLabel="GET CONNECTED"
        title="Choose how you'd like to access the internet"
        description="Select one of the options below."
      >
        <div className="space-y-4">
          {options.map((option) => (
            <button
              key={option.title}
              onClick={() => router.push(option.path)}
              className={`w-full rounded-2xl bg-gradient-to-r ${option.color} p-5 text-left text-white shadow-lg transition duration-300 hover:scale-[1.02]`}
            >
              <h3 className="text-lg font-bold">{option.title}</h3>

              <p className="mt-2 text-sm text-white/90">
                {option.description}
              </p>
            </button>
          ))}
        </div>
      </StepCard>

      <div className="px-6 pb-6">
        <Footer />
      </div>
    </>
  );
}
