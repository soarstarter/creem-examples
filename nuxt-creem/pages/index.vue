<script setup lang="ts">
import { ref } from "vue";
import { Check, Loader2 } from "lucide-vue-next";

useHead({
  title: "Creem Payment Example — Nuxt",
  meta: [
    {
      name: "description",
      content:
        "A minimal example showing how to integrate Creem checkout and webhooks with Nuxt.",
    },
  ],
});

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

const plans: Plan[] = [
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

const loadingPlan = ref<PlanKey | null>(null);
const error = ref<string | null>(null);

async function handleCheckout(plan: PlanKey) {
  error.value = null;
  loadingPlan.value = plan;
  try {
    const data = await $fetch<{ checkoutUrl?: string }>(
      "/api/creem/checkout",
      {
        method: "POST",
        body: { plan },
      },
    );
    if (!data.checkoutUrl) {
      error.value = "Failed to start checkout";
      loadingPlan.value = null;
      return;
    }
    window.location.href = data.checkoutUrl;
  } catch (err) {
    const message =
      (err as { statusMessage?: string; data?: { statusMessage?: string } })
        ?.statusMessage ??
      (err as { data?: { statusMessage?: string } })?.data?.statusMessage ??
      "Something went wrong. Please try again.";
    error.value = message;
    loadingPlan.value = null;
  }
}
</script>

<template>
  <main class="flex min-h-screen items-center justify-center px-4 py-16">
    <div class="w-full max-w-5xl">
      <div class="mb-10 text-center">
        <h1 class="mb-2 text-3xl font-bold tracking-tight">
          Creem Payment Example
        </h1>
        <p class="text-sm text-neutral-600">
          A minimal example showing how to integrate Creem checkout and webhooks
          with Nuxt.
        </p>
      </div>

      <div
        v-if="error"
        class="mx-auto mb-6 max-w-md rounded-lg bg-red-50 px-4 py-2 text-center text-sm text-red-700"
      >
        {{ error }}
      </div>

      <div class="grid gap-6 md:grid-cols-3">
        <div
          v-for="plan in plans"
          :key="plan.key"
          :class="[
            'relative flex flex-col rounded-3xl border bg-white p-8 shadow-lg',
            plan.popular ? 'border-brand shadow-xl' : 'border-neutral-200',
          ]"
        >
          <div
            v-if="plan.popular"
            class="absolute -top-3 left-1/2 -translate-x-1/2"
          >
            <span
              class="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-neutral-900"
            >
              Most popular
            </span>
          </div>

          <div class="mb-6 text-center">
            <h2 class="mb-2 text-xl font-semibold">{{ plan.name }}</h2>
            <div class="mb-4 flex items-baseline justify-center gap-1">
              <span class="text-5xl font-bold">{{ plan.price }}</span>
              <span class="text-lg text-neutral-500">{{ plan.interval }}</span>
            </div>
            <p class="text-sm text-neutral-600">{{ plan.description }}</p>
          </div>

          <button
            type="button"
            :disabled="loadingPlan !== null"
            class="mb-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3 text-sm font-medium text-neutral-900 transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60"
            @click="handleCheckout(plan.key)"
          >
            <Loader2 v-if="loadingPlan === plan.key" class="size-4 animate-spin" />
            <span>
              {{ loadingPlan === plan.key ? "Starting checkout..." : plan.cta }}
            </span>
          </button>

          <hr class="mb-4 border-dashed border-neutral-200" />
          <ul class="space-y-3">
            <li
              v-for="feature in plan.features"
              :key="feature"
              class="flex items-center gap-2 text-sm"
            >
              <Check class="size-4 shrink-0 text-green-500" />
              <span>{{ feature }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </main>
</template>
