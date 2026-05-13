import { z } from "zod";
import { createCreemCheckout } from "~/server/utils/creem";

const bodySchema = z.object({
  plan: z.enum(["monthly", "yearly", "lifetime"]),
  email: z.string().email().optional(),
});

type Plan = z.infer<typeof bodySchema>["plan"];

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

export default defineEventHandler(async (event) => {
  const body = await readBody(event).catch(() => ({}));
  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    throw createError({ statusCode: 400, statusMessage: "Invalid request body" });
  }

  const config = useRuntimeConfig();
  const productIdMap: Record<Plan, string | undefined> = {
    monthly: config.creemProductIdMonthly,
    yearly: config.creemProductIdYearly,
    lifetime: config.creemProductIdLifetime,
  };

  const productId = productIdMap[parsed.data.plan];
  if (!productId) {
    throw createError({
      statusCode: 500,
      statusMessage: `Product ID for plan "${parsed.data.plan}" is not configured`,
    });
  }

  const appUrl = config.public.appUrl || getRequestURL(event).origin;
  const email = parsed.data.email ?? "test@example.com";
  const orderNo = buildOrderNo();
  const successUrl = `${appUrl}/success?orderId=${orderNo}`;

  try {
    const result = await createCreemCheckout({
      productId,
      successUrl,
      requestId: orderNo,
      email,
    });

    return {
      orderNo,
      checkoutUrl: result.checkoutUrl,
    };
  } catch (err) {
    console.error("[creem] checkout creation failed:", err);
    throw createError({
      statusCode: 500,
      statusMessage: "Failed to create checkout",
    });
  }
});
