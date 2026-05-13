import { createFileRoute } from "@tanstack/react-router";
import { Check, Loader2 } from "lucide-react";
import { useState } from "react";

type PlanKey = "monthly" | "yearly" | "lifetime";

interface Plan {
  key: PlanKey;
  name: string;
  price: string;
  interval: string;
  description: string;
  cta: string;
  features: string[];
  popular?: boolean;
}

const PLANS: Plan[] = [
  {
    key: "monthly",
    name: "Pro Monthly",
    price: "$29",
    interval: "/month",
    description: "Billed monthly. Cancel anytime.",
    cta: "Start Checkout",
    features: [
      "Creem subscription checkout",
      "Webhook handler with HMAC verification",
      "Success and cancel pages",
    ],
  },
  {
    key: "yearly",
    name: "Pro Yearly",
    price: "$290",
    interval: "/year",
    description: "Save ~17% vs. monthly billing.",
    cta: "Start Checkout",
    popular: true,
    features: [
      "Everything in Pro Monthly",
      "Annual subscription product ID",
      "Same webhook handler reused",
    ],
  },
  {
    key: "lifetime",
    name: "Lifetime",
    price: "$499",
    interval: " one-time",
    description: "One-time payment. Yours forever.",
    cta: "Get Lifetime Access",
    features: [
      "One-time Creem product",
      "No recurring billing",
      "Demonstrates one_time flow",
    ],
  },
];

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const [loadingPlan, setLoadingPlan] = useState<PlanKey | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout(plan: PlanKey) {
    setError(null);
    setLoadingPlan(plan);
    try {
      const res = await fetch("/api/creem/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = await res.json();
      if (!res.ok || !data.checkoutUrl) {
        setError(data.error ?? "Failed to start checkout");
        setLoadingPlan(null);
        return;
      }
      window.location.href = data.checkoutUrl;
    } catch {
      setError("Something went wrong. Please try again.");
      setLoadingPlan(null);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-16">
      <div className="w-full max-w-5xl">
        <div className="mb-10 text-center">
          <h1 className="mb-2 text-3xl font-bold tracking-tight">
            Creem Payment Example
          </h1>
          <p className="text-sm text-neutral-600">
            A minimal example showing how to integrate Creem checkout and
            webhooks with TanStack Start.
          </p>
        </div>

        {error && (
          <div className="mx-auto mb-6 max-w-md rounded-lg bg-red-50 px-4 py-2 text-center text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-3">
          {PLANS.map((plan) => {
            const isLoading = loadingPlan === plan.key;
            return (
              <div
                key={plan.key}
                className={`relative flex flex-col rounded-3xl border bg-white p-8 shadow-lg ${
                  plan.popular ? "border-brand shadow-xl" : "border-neutral-200"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-neutral-900">
                      Most popular
                    </span>
                  </div>
                )}

                <div className="mb-6 text-center">
                  <h2 className="mb-2 text-xl font-semibold">{plan.name}</h2>
                  <div className="mb-4 flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-lg text-neutral-500">
                      {plan.interval}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-600">{plan.description}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCheckout(plan.key)}
                  disabled={loadingPlan !== null}
                  className="mb-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-medium text-neutral-900 transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoading && <Loader2 className="size-4 animate-spin" />}
                  {isLoading ? "Starting checkout..." : plan.cta}
                </button>

                <hr className="mb-4 border-dashed border-neutral-200" />
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm"
                    >
                      <Check className="size-4 shrink-0 text-green-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
