import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { createCreemCheckout } from "@/lib/creem";

const bodySchema = z.object({
  plan: z.enum(["monthly", "yearly", "lifetime"]),
  email: z.string().email().optional(),
});

type Plan = z.infer<typeof bodySchema>["plan"];

const PRODUCT_ID_ENV: Record<Plan, string> = {
  monthly: "CREEM_PRODUCT_ID_MONTHLY",
  yearly: "CREEM_PRODUCT_ID_YEARLY",
  lifetime: "CREEM_PRODUCT_ID_LIFETIME",
};

function buildOrderNo(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  const ts = [
    now.getFullYear(),
    pad(now.getMonth() + 1),
    pad(now.getDate()),
    pad(now.getHours()),
    pad(now.getMinutes()),
    pad(now.getSeconds()),
  ].join("");
  const rand = String(Math.floor(Math.random() * 1_000_000)).padStart(6, "0");
  return `${ts}${rand}`;
}

export const Route = createFileRoute("/api/creem/checkout")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let parsed;
        try {
          const body = await request.json().catch(() => ({}));
          parsed = bodySchema.parse(body);
        } catch {
          return Response.json(
            { error: "Invalid request body" },
            { status: 400 },
          );
        }

        const envKey = PRODUCT_ID_ENV[parsed.plan];
        const productId = process.env[envKey];
        if (!productId) {
          return Response.json(
            { error: `${envKey} is not configured` },
            { status: 500 },
          );
        }

        const appUrl = process.env.APP_URL ?? new URL(request.url).origin;
        const email = parsed.email ?? "test@example.com";
        const orderNo = buildOrderNo();
        const successUrl = `${appUrl}/success?orderId=${orderNo}`;

        try {
          const result = await createCreemCheckout({
            productId,
            successUrl,
            requestId: orderNo,
            email,
          });
          return Response.json({
            orderNo,
            checkoutUrl: result.checkoutUrl,
          });
        } catch (err) {
          console.error("[creem] checkout creation failed:", err);
          return Response.json(
            { error: "Failed to create checkout" },
            { status: 500 },
          );
        }
      },
    },
  },
});
