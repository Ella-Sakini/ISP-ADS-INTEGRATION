'use client';

import { useState } from 'react';
import Link from 'next/link';
import PortalCard from '../../components/PortalCard';
import { PACKAGES } from '../../lib/packages';

export default function PayPage() {
  const [selected, setSelected] = useState('30min');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  // Find the selected package
  const pkg =
    PACKAGES.flatMap((group) => group.options).find(
      (option) => option.id === selected
    ) || {};

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setMessage('');

    try {
      const res = await fetch('/api/mpesa/stkpush', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          packageId: selected,
          phone,
        }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Payment request failed');

      setStatus('pending');
      setMessage(
        'Check your phone and enter your M-Pesa PIN to complete payment.'
      );
    } catch (err) {
      setStatus('error');
      setMessage(err.message);
    }
  };

  return (
    <main className="portal-shell">
      <PortalCard
        step={2}
        title="Buy Uninterrupted WiFi"
        subtitle="Continue to your ISP's subscription packages."
        stepLabel="Payment"
      >
        {/* ISP Packages */}
        <div className="mb-6 p-4 rounded-xl border border-slate-200 bg-slate-50">
          <h3 className="font-semibold text-slate-800">
            Already know the package you want?
          </h3>

          <p className="text-sm text-slate-500 mt-2">
            Continue to your Internet Service Provider's subscription page.
          </p>

          <a
            href="https://your-isp-payment-page.com"
            className="block mt-4 w-full text-center py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          >
            Continue to ISP Packages
          </a>
        </div>

        {/* Quick Passes */}
        {PACKAGES.map((group) => (
          <div key={group.id} className="mb-6">
            <h3 className="text-lg font-bold mb-3">
              {group.title}
            </h3>

            <div className="flex gap-3 overflow-x-auto pb-2">
              {group.options.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelected(option.id)}
                  className={`min-w-[150px] p-4 rounded-xl border transition relative ${
                    selected === option.id
                      ? 'border-brand-teal bg-teal-50'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  {option.popular && (
                    <span className="absolute -top-2 right-2 text-[10px] bg-green-600 text-white px-2 py-1 rounded-full">
                      Popular
                    </span>
                  )}

                  <p className="font-semibold">
                    {option.label}
                  </p>

                  <p className="text-lg font-bold text-brand-teal">
                    KES {option.price}
                  </p>
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Payment Form */}
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label className="text-xs font-semibold text-slate-500 mb-1 block">
              M-Pesa Phone Number
            </label>

            <input
              type="tel"
              required
              placeholder="2547XXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3 py-3 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-brand-teal"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending' || status === 'pending'}
            className="w-full py-3 rounded-lg bg-brand-green text-white font-semibold hover:opacity-90 disabled:opacity-50"
          >
            {status === 'sending'
              ? 'Sending Request...'
              : `📲 Pay KES ${pkg.price || 0} with M-Pesa`}
          </button>

          {message && (
            <p
              className={`text-sm text-center ${
                status === 'error'
                  ? 'text-red-500'
                  : 'text-slate-500'
              }`}
            >
              {message}
            </p>
          )}
        </form>

        <Link
          href="/"
          className="block w-full text-center mt-4 py-3 rounded-lg border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50"
        >
          ← Back to Portal
        </Link>
      </PortalCard>
    </main>
  );
}
