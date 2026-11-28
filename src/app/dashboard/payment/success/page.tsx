
"use client";

import Link from "next/link";
import { CheckCircle, ArrowRight, Crown } from "lucide-react";

export default function PaymentSuccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-4 py-10">
      <div className="w-full max-w-lg rounded-3xl border border-[#EAE7DF] bg-white p-8 text-center shadow-sm sm:p-10">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#EAF2E8] text-[#526B57]">
          <CheckCircle size={42} />
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-[#A47D52]">
          <Crown size={20} />
          <span className="text-sm font-semibold">
            WedPlan Premium
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-semibold text-[#303B32]">
          Thank You!
        </h1>

        <p className="mt-4 text-sm leading-7 text-gray-500">
          Your checkout process has been completed. Your Premium
          subscription will become active after our server verifies
          your payment.
        </p>

        <div className="mt-7 rounded-2xl bg-[#FAF9F6] p-5 text-left">
          <h2 className="font-semibold text-[#303B32]">
            What's next?
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Return to your vendor dashboard to check your current
            subscription status and access your Premium features
            once activation is confirmed.
          </p>
        </div>

        <Link
          href="/dashboard"
          className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#526B57] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#405345]"
        >
          Back to Dashboard
          <ArrowRight size={18} />
        </Link>

        <Link
          href="/dashboard/subscription"
          className="mt-4 inline-block text-sm font-medium text-[#A47D52] hover:underline"
        >
          View Subscription Details
        </Link>
      </div>
    </main>
  );
}
