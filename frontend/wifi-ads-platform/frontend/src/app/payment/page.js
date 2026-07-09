"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import { paymentService } from "@/services/paymentService";
import { formatCurrency } from "@/utils/formatters";

const PHONE_REGEX = /^254\d{9}$/; 

function PaymentForm() {
  const router = useRouter();
  const params = useSearchParams();
  const packageId = params.get("package") ?? "day";
  const price = Number(params.get("price") ?? 50);

  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("idle"); // idle | processing | confirming | error
  const [error, setError] = useState("");

  const handlePhoneChange = (e) => {
    // Strip anything that isn't a digit
    const digitsOnly = e.target.value.replace(/\D/g, "");
    setPhone(digitsOnly);
  };

  const handlePay = async () => {
    setError("");

    if (!PHONE_REGEX.test(phone)) {
      setError("Enter a valid M-Pesa number, e.g. 2547XXXXXXXX.");
      return;
    }

    setStatus("processing");

    const initiated = await paymentService.initiatePayment({
      packageId,
      phoneNumber: phone,
    });

    if (!initiated.ok) {
      setStatus("error");
      setError(initiated.error);
      return;
    }

    setStatus("confirming");

    const confirmed = await paymentService.confirmPayment(initiated.reference);

    if (confirmed.ok) {
      router.push(`/reward?source=payment&package=${packageId}`);
    } else {
      setStatus("error");
      setError(confirmed.error ?? "Payment could not be confirmed. Please try again.");
    }
  };

  return (
    <>
      <Header
        title="Pay with M-Pesa"
        description={`${formatCurrency(price)} for the ${packageId} bundle.`}
      />
      <div className="px-6 py-6">
        <label className="block text-xs font-semibold text-ink">
          M-Pesa phone number
        </label>
        <input
          type="tel"
          inputMode="numeric"
          pattern="[0-9]*"
          required
          placeholder="2547XXXXXXXX"
          value={phone}
          onChange={handlePhoneChange}
          maxLength={12}
          className="w-full px-3 py-3 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-brand-teal"
        />

        {error ? (
          <p className="mt-2 text-xs font-semibold text-red-600">{error}</p>
        ) : null}

        <Button
          className="mt-5"
          loading={status === "processing" || status === "confirming"}
          onClick={handlePay}
        >
          {status === "confirming" ? "Confirming payment…" : `Pay ${formatCurrency(price)}`}
        </Button>
      </div>
      <div className="px-6 pb-6">
        <Footer />
      </div>
    </>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={null}>
      <PaymentForm />
    </Suspense>
  );
}
