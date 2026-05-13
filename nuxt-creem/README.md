# Nuxt Creem Example

A minimal Creem payment integration example for Nuxt 4.

## Features

- Create Creem checkout session
- Redirect user to Creem checkout
- Handle Creem webhook events with HMAC-SHA256 signature verification
- Success and cancel pages
- Three-tier pricing card UI (monthly / yearly / lifetime) with Tailwind CSS
- `runtimeConfig` for environment variables

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Fill in your Creem credentials in `.env`:
   - `CREEM_API_KEY` — your Creem API key
   - `CREEM_WEBHOOK_SECRET` — webhook signing secret from your Creem dashboard
   - `CREEM_PRODUCT_ID_MONTHLY` — monthly subscription product ID
   - `CREEM_PRODUCT_ID_YEARLY` — yearly subscription product ID
   - `CREEM_PRODUCT_ID_LIFETIME` — one-time lifetime product ID
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) and click **Start Checkout** on any plan.
6. In the Creem dashboard, configure your webhook endpoint to point at:
   ```
   <your-public-url>/webhooks/creem
   ```
   For local development, use a tunneling service (e.g. ngrok) and set `APP_URL` accordingly.

## Environment Variables

| Variable                    | Description                                         |
| --------------------------- | --------------------------------------------------- |
| `CREEM_API_KEY`             | Creem API key (server-side only)                    |
| `CREEM_WEBHOOK_SECRET`      | Secret used to verify the `creem-signature` header  |
| `CREEM_PRODUCT_ID_MONTHLY`  | Product ID for the monthly subscription             |
| `CREEM_PRODUCT_ID_YEARLY`   | Product ID for the yearly subscription              |
| `CREEM_PRODUCT_ID_LIFETIME` | Product ID for the one-time lifetime purchase       |
| `CREEM_SERVER_IDX`          | Creem server index (default `0`)                    |
| `APP_URL`                   | Public URL of this app (used to build success URLs) |

Nuxt reads env vars via `runtimeConfig` in `nuxt.config.ts` and exposes them in
server routes through `useRuntimeConfig()`.

## Webhook Endpoint

```
POST /webhooks/creem
```

The handler:

1. Reads the raw request body.
2. Verifies the `creem-signature` header against `CREEM_WEBHOOK_SECRET` using HMAC-SHA256.
3. Logs the parsed event and leaves `TODO` markers where you would persist data or grant product access.

## Project Structure

```
nuxt-creem/
├─ pages/
│  ├─ index.vue              # Pricing cards + Start Checkout button
│  ├─ success.vue            # Payment success page
│  └─ cancel.vue             # Payment canceled page
├─ server/
│  ├─ api/creem/checkout.post.ts
│  ├─ routes/webhooks/creem.post.ts
│  └─ utils/creem.ts         # Creem SDK wrapper + signature verification
├─ assets/css/tailwind.css   # Tailwind v4 entry + brand theme
├─ nuxt.config.ts
└─ .env.example
```

> Note: `server/routes/webhooks/creem.post.ts` is mounted at the bare path
> `/webhooks/creem` (not `/api/webhooks/creem`). This is the standard Nitro
> convention for files under `server/routes/`.

## Disclaimer

This is a minimal example. In a real application you should add:

- Authentication (so the `email` and `userId` come from a logged-in user)
- Database persistence for orders and subscriptions
- Idempotent webhook processing
- Production-grade error handling and observability
