import { verifyCreemSignature } from "~/server/utils/creem";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const secret = config.creemWebhookSecret;
  if (!secret) {
    console.error("[creem-webhook] CREEM_WEBHOOK_SECRET is not configured");
    throw createError({
      statusCode: 500,
      statusMessage: "Webhook secret not configured",
    });
  }

  const rawBody = (await readRawBody(event, "utf8")) ?? "";
  const signature = getHeader(event, "creem-signature") ?? null;

  if (!verifyCreemSignature(rawBody, signature, secret)) {
    throw createError({ statusCode: 401, statusMessage: "Invalid signature" });
  }

  let payload: { eventType?: string; object?: unknown };
  try {
    payload = JSON.parse(rawBody);
  } catch {
    throw createError({ statusCode: 400, statusMessage: "Invalid JSON" });
  }

  switch (payload.eventType) {
    case "checkout.completed":
      console.log("[creem-webhook] checkout.completed:", payload.object);
      // TODO: Update your database here.
      // TODO: Grant access to the purchased product here.
      break;
    case "subscription.paid":
      console.log("[creem-webhook] subscription.paid:", payload.object);
      // TODO: Update your user's subscription in your database.
      break;
    default:
      console.log("[creem-webhook] unhandled event:", payload.eventType);
  }

  return "ok";
});
