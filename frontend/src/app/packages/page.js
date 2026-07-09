"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Button from "@/components/Button";

const HOURLY_PACKAGES = [
  { id: "1hr", label: "1 Hour", price: 10 },
  { id: "2hr", label: "2 Hours", price: 20 },
  { id: "3hr", label: "3 Hours", price: 30 },
  { id: "6hr", label: "6 Hours", price: 50 },
];

const DAILY_PACKAGES = [
  { id: "1day", label: "1 Day", price: 100 },
  { id: "3day", label: "3 Days", price: 250 },
  { id: "7day", label: "7 Days", price: 500 },
];

export default function PackagesPage() {
  const router = useRouter();

  const [packageType, setPackageType] = useState("hourly");
  const [selectedPackage, setSelectedPackage] = useState(HOURLY_PACKAGES[0]);

  const handleTypeChange = (type) => {
    setPackageType(type);

    if (type === "hourly") {
      setSelectedPackage(HOURLY_PACKAGES[0]);
    } else {
      setSelectedPackage(DAILY_PACKAGES[0]);
    }
  };

  const currentPackages =
    packageType === "hourly"
      ? HOURLY_PACKAGES
      : DAILY_PACKAGES;

  return (
    <>
      <Header
        title="Choose an Internet Package"
        description="Select your preferred package."
      />

      <div className="px-6 py-6">

        <label className="text-sm font-semibold">
          Package Type
        </label>

        <select
          value={packageType}
          onChange={(e) => handleTypeChange(e.target.value)}
          className="mt-2 mb-5 w-full rounded-xl border p-3"
        >
          <option value="hourly">Hourly Packages</option>
          <option value="daily">Daily Packages</option>
        </select>

        <label className="text-sm font-semibold">
          Duration
        </label>

        <select
          value={selectedPackage.id}
          onChange={(e) =>
            setSelectedPackage(
              currentPackages.find(
                (pkg) => pkg.id === e.target.value
              )
            )
          }
          className="mt-2 w-full rounded-xl border p-3"
        >
          {currentPackages.map((pkg) => (
            <option
              key={pkg.id}
              value={pkg.id}
            >
              {pkg.label} - KES {pkg.price}
            </option>
          ))}
        </select>

        <div className="mt-8 rounded-xl bg-slate-100 p-5">

          <h3 className="font-bold text-lg">
            Selected Package
          </h3>

          <p className="mt-2">
            {selectedPackage.label}
          </p>

          <p className="font-semibold text-brand-green">
            KES {selectedPackage.price}
          </p>

        </div>

        <Button
          className="mt-6"
          onClick={() =>
            router.push(
              `/payment?package=${selectedPackage.id}&price=${selectedPackage.price}`
            )
          }
        >
          Continue to Payment
        </Button>

      </div>

      <div className="px-6 pb-6">
        <Footer />
      </div>
    </>
  );
}
