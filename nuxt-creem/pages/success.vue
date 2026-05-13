<script setup lang="ts">
import { CircleCheck } from "lucide-vue-next";

useHead({ title: "Payment successful" });

const route = useRoute();
const orderId = computed(() =>
  typeof route.query.orderId === "string" ? route.query.orderId : null,
);
</script>

<template>
  <main class="flex min-h-screen items-center justify-center px-4 py-16">
    <div class="mx-auto max-w-md text-center">
      <div class="mb-6 flex justify-center">
        <CircleCheck class="size-16 text-green-500" />
      </div>
      <h1 class="mb-2 text-3xl font-bold">Payment successful</h1>
      <p class="mb-6 text-neutral-600">Thank you for your purchase.</p>
      <p v-if="orderId" class="mb-8 text-sm text-neutral-500">
        Order: {{ orderId }}
      </p>
      <NuxtLink
        to="/"
        class="inline-flex items-center justify-center rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-900 transition hover:bg-neutral-50"
      >
        Back to home
      </NuxtLink>
    </div>
  </main>
</template>
