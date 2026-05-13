import tailwindcss from "@tailwindcss/vite";

// Use the project root as srcDir so we can keep the structure the migration
// guide prescribes (pages/, server/, assets/ at the top level) instead of
// Nuxt 4's default `app/` directory.
export default defineNuxtConfig({
  srcDir: ".",
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/tailwind.css"],
  vite: {
    plugins: [tailwindcss()],
  },
  runtimeConfig: {
    creemApiKey: process.env.CREEM_API_KEY,
    creemWebhookSecret: process.env.CREEM_WEBHOOK_SECRET,
    creemServerIdx: process.env.CREEM_SERVER_IDX,
    creemProductIdMonthly: process.env.CREEM_PRODUCT_ID_MONTHLY,
    creemProductIdYearly: process.env.CREEM_PRODUCT_ID_YEARLY,
    creemProductIdLifetime: process.env.CREEM_PRODUCT_ID_LIFETIME,
    public: {
      appUrl: process.env.APP_URL,
    },
  },
});
