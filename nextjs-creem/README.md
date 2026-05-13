# Next.js Creem Example

A minimal Creem payment integration example for Next.js (App Router).

## Features

- Create Creem checkout session
- Redirect user to Creem checkout
- Handle Creem webhook events with HMAC-SHA256 signature verification
- Success and cancel pages
- Single-product pricing card UI (Tailwind CSS)
- `.env.example` for the only environment variables you need

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
3. Fill in your Creem credentials in `.env.local`:
   - `CREEM_API_KEY` — your Creem API key
   - `CREEM_WEBHOOK_SECRET` — webhook signing secret from your Creem dashboard
   - `CREEM_PRODUCT_ID_MONTHLY` — monthly subscription product ID
   - `CREEM_PRODUCT_ID_YEARLY` — yearly subscription product ID
   - `CREEM_PRODUCT_ID_LIFETIME` — one-time lifetime product ID
4. Start the dev server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) and click **Start Checkout**.
6. In the Creem dashboard, configure your webhook endpoint to point at:
   ```
   <your-public-url>/api/webhooks/creem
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

## Webhook Endpoint

```
POST /api/webhooks/creem
```

The handler:

1. Reads the raw request body.
2. Verifies the `creem-signature` header against `CREEM_WEBHOOK_SECRET` using HMAC-SHA256.
3. Logs the parsed event and leaves `TODO` markers where you would persist data or grant product access.

## Project Structure

```
nextjs-creem/
├─ app/
│  ├─ page.tsx                  # Pricing card + Start Checkout button
│  ├─ success/page.tsx          # Payment success page
│  ├─ cancel/page.tsx           # Payment canceled page
│  └─ api/
│     ├─ creem/checkout/route.ts
│     └─ webhooks/creem/route.ts
├─ lib/
│  └─ creem.ts                  # Creem SDK wrapper + signature verification
└─ .env.example
```

## Disclaimer

This is a minimal example. In a real application you should add:

- Authentication (so the `email` and `userId` come from a logged-in user)
- Database persistence for orders and subscriptions
- Idempotent webhook processing
- Production-grade error handling and observability
