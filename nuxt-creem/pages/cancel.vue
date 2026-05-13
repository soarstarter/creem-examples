<script setup lang="ts">
import { CircleX } from "lucide-vue-next";

useHead({ title: "Payment canceled" });
</script>

<template>
  <main class="flex min-h-screen items-center justify-center px-4 py-16">
    <div class="mx-auto max-w-md text-center">
      <div class="mb-6 flex justify-center">
        <CircleX class="size-16 text-neutral-400" />
      </div>
      <h1 class="mb-2 text-3xl font-bold">Payment canceled</h1>
      <p class="mb-8 text-neutral-600">You can try again anytime.</p>
      <NuxtLink
        to="/"
        class="inline-flex items-center justify-center rounded-xl bg-brand px-4 py-2 text-sm font-medium text-neutral-900 transition hover:bg-brand-hover"
      >
        Back to home
      </NuxtLink>
    </div>
  </main>
</template>
