# Creem Examples

Open-source Creem payment integration examples for modern SaaS builders.

This repository includes practical examples for integrating Creem with popular web frameworks:

| Example | Framework | Features |
|---|---|---|
| [nextjs-creem](./nextjs-creem) | Next.js (App Router) | Checkout, Webhooks, Success Page |
| [nuxt-creem](./nuxt-creem) | Nuxt 4 | Checkout, Webhooks, Success Page |
| [tanstack-creem](./tanstack-creem) | TanStack Start | Checkout, Webhooks, Success Page |

Each example is independently runnable: the same three-tier pricing UI, the same `Creem` SDK wrapper, the same HMAC-SHA256 webhook signature verification — only the framework adapter differs.

## Preview

**1. Pricing page** — three plans (Monthly / Yearly / Lifetime) styled with Creem's brand color.

![Pricing page with three plans](./images/checkout.png)

**2. Creem-hosted checkout** — after clicking *Start Checkout*, the user is redirected to Creem's secure payment page.

![Creem-hosted checkout success](./public/paying.png)

**3. Success page** — Creem redirects back to your app with the order ID in the URL.

![Local success page with order ID](./images/pay-success.png)

## What is included

- Minimal checkout flow (one `Creem` SDK call per framework)
- Webhook handling with HMAC-SHA256 signature verification
- Success and cancel pages
- `.env.example` files with the same variables across all three examples
- Framework-specific server-route conventions documented in each subproject's README

## What is not included

- Authentication
- Database persistence
- User dashboard
- Full SaaS template
- Production billing system

Built by [SoarStarter](https://soarstarter.com).
