
"use client";

import { useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import {
  ArrowLeft,
  Check,
  Crown,
  CreditCard,
  Sparkles,
} from "lucide-react";

type SessionUser = {
  name: string;
  email: string;
  role?: string;
  subscriptionPlan?: string;
};

export default function SubscriptionPage() {
  const { data: session, isPending } = authClient.useSession();

  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  const user = session?.user as SessionUser | undefined;

  const currentPlan = user?.subscriptionPlan || "free";
  const isPremium = currentPlan === "premium";

  const handleUpgrade = async () => {
    setPaymentLoading(true);
    setPaymentError("");

    try {
      const response = await fetch(
        "https://wedplan-server-b3ex.onrender.com/api/payments/checkout",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Could not start the checkout process"
        );
      }

      if (!result.url) {
        throw new Error("Checkout URL was not returned by the server");
      }

      window.location.assign(result.url);
    } catch (error) {
      setPaymentError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setPaymentLoading(false);
    }
  };

  if (isPending) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FAF9F6]">
        <p className="text-sm text-gray-500">
          Loading subscription details...
        </p>
      </main>
    );
  }

  if (!session || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-4">
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-semibold text-[#303B32]">
            Sign in required
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Please sign in to manage your subscription.
          </p>
          <Link
            href="/sign-in?redirect=/dashboard/subscription"
            className="mt-5 inline-flex rounded-full bg-[#526B57] px-6 py-3 text-sm font-medium text-white"
          >
            Sign In
          </Link>
        </div>
      </main>
    );
  }

  if (user.role !== "vendor") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FAF9F6] px-4">
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-semibold text-[#303B32]">
            Vendor access only
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Subscription management is available only to vendor accounts.
          </p>
          <Link
            href="/dashboard"
            className="mt-5 inline-flex rounded-full bg-[#526B57] px-6 py-3 text-sm font-medium text-white"
          >
            Return to Dashboard
          </Link>
        </div>
      </main>
    );
  }

  const freeFeatures = [
    "Create up to 3 active services",
    "Manage service listings",
    "Receive customer booking requests",
    "Manage booking requests",
  ];

  const premiumFeatures = [
    "Unlimited active service listings",
    "Premium vendor badge",
    "Manage all your services",
    "Receive customer booking requests",
    "Manage booking requests",
    "All Free Plan features",
  ];

  return (
    <main className="min-h-screen bg-[#FAF9F6] px-4 py-8 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-5xl">

        {/* Back navigation */}
        <Link
          href="/dashboard"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#EAE7DF] bg-white px-5 py-2.5 text-sm font-medium text-[#526B57] transition hover:bg-[#EEECE5]"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        {/* Page heading */}
        <div className="mb-8">
          <p className="text-sm font-medium text-[#A47D52]">
            Vendor Account
          </p>

          <h1 className="mt-2 text-3xl font-semibold text-[#303B32] sm:text-4xl">
            Subscription Plans
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
            Choose the plan that works best for your wedding business.
            Upgrade to Premium to unlock unlimited active service listings.
          </p>
        </div>

        {/* Current subscription */}
        <section className="mb-8 rounded-2xl border border-[#EAE7DF] bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-500">
                Your current subscription
              </p>

              <div className="mt-2 flex items-center gap-2">
                {isPremium && (
                  <Crown className="text-[#A47D52]" size={23} />
                )}

                <h2 className="text-2xl font-semibold capitalize text-[#303B32]">
                  {currentPlan} Plan
                </h2>
              </div>

              <p className="mt-2 text-sm text-gray-500">
                {isPremium
                  ? "Your Premium subscription is active."
                  : "You are currently using the Free Plan."}
              </p>
            </div>

            <span
              className={`w-fit rounded-full px-5 py-2 text-sm font-semibold ${
                isPremium
                  ? "bg-[#EAF2E8] text-[#526B57]"
                  : "bg-[#F2EEE6] text-[#A47D52]"
              }`}
            >
              {isPremium ? "Premium Member" : "Free Member"}
            </span>
          </div>
        </section>

        {/* Plan comparison */}
        <div className="grid gap-6 md:grid-cols-2">

          {/* Free Plan */}
          <section className="rounded-2xl border border-[#EAE7DF] bg-white p-7 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F2EEE6] text-[#A47D52]">
              <CreditCard size={24} />
            </div>

            <h2 className="mt-5 text-2xl font-semibold text-[#303B32]">
              Free Plan
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              A good starting point for wedding service providers.
            </p>

            <p className="mt-6 text-3xl font-semibold text-[#303B32]">
              Free
            </p>

            <div className="my-6 border-t border-[#EAE7DF]" />

            <h3 className="mb-4 text-sm font-semibold text-[#303B32]">
              Plan Features
            </h3>

            <ul className="space-y-4">
              {freeFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm text-gray-600"
                >
                  <Check
                    size={18}
                    className="mt-0.5 shrink-0 text-[#526B57]"
                  />
                  {feature}
                </li>
              ))}
            </ul>

            {isPremium ? (
              <div className="mt-8 rounded-full border border-[#EAE7DF] px-5 py-3 text-center text-sm font-medium text-gray-400">
                Free Plan
              </div>
            ) : (
              <div className="mt-8 rounded-full bg-[#F2EEE6] px-5 py-3 text-center text-sm font-semibold text-[#526B57]">
                Your Current Plan
              </div>
            )}
          </section>

          {/* Premium Plan */}
          <section className="relative rounded-2xl border border-[#C8B18F] bg-white p-7 shadow-sm">
            <div className="absolute right-6 top-6 rounded-full bg-[#F2EEE6] px-3 py-1 text-xs font-semibold text-[#A47D52]">
              PREMIUM
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F2EEE6] text-[#A47D52]">
              <Sparkles size={24} />
            </div>

            <h2 className="mt-5 text-2xl font-semibold text-[#303B32]">
              Premium Plan
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              More freedom and visibility for growing wedding businesses.
            </p>

            <p className="mt-6 text-3xl font-semibold text-[#303B32]">
              Paid Plan
            </p>

            <p className="mt-1 text-xs text-gray-400">
              Price will be displayed at checkout.
            </p>

            <div className="my-6 border-t border-[#EAE7DF]" />

            <h3 className="mb-4 text-sm font-semibold text-[#303B32]">
              Everything included
            </h3>

            <ul className="space-y-4">
              {premiumFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm text-gray-600"
                >
                  <Check
                    size={18}
                    className="mt-0.5 shrink-0 text-[#526B57]"
                  />
                  {feature}
                </li>
              ))}
            </ul>

            {isPremium ? (
              <div className="mt-8 rounded-full bg-[#EAF2E8] px-5 py-3 text-center text-sm font-semibold text-[#526B57]">
                Your Current Plan
              </div>
            ) : (
              <button
                type="button"
                onClick={handleUpgrade}
                disabled={paymentLoading}
                className="mt-8 w-full rounded-full bg-[#526B57] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#405345] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {paymentLoading
                  ? "Connecting to Checkout..."
                  : "Upgrade to Premium"}
              </button>
            )}
          </section>
        </div>

        {/* Payment error */}
        {paymentError && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {paymentError}
          </div>
        )}

        {/* Payment information */}
        <div className="mt-8 rounded-2xl border border-[#EAE7DF] bg-white p-5">
          <p className="text-sm leading-6 text-gray-500">
            <strong className="text-[#303B32]">Payment information:</strong>{" "}
            Premium activation is confirmed by the server after it verifies
            the payment provider's webhook. Returning from checkout alone
            does not activate a subscription.
          </p>
        </div>

      </div>
    </main>
  );
}
