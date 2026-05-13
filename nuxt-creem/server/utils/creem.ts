import { createHmac, timingSafeEqual } from "node:crypto";
import { Creem } from "creem";

function getCreemClient() {
  const config = useRuntimeConfig();
  return new Creem({
    serverIdx: Number(config.creemServerIdx ?? 0),
    apiKey: config.creemApiKey,
  });
}

interface CreateCheckoutParams {
  productId: string;
  successUrl: string;
  requestId: string;
  email: string;
}

export async function createCreemCheckout(params: CreateCheckoutParams) {
  const creem = getCreemClient();
  return await creem.checkouts.create({
    productId: params.productId,
    successUrl: params.successUrl,
    requestId: params.requestId,
    customer: { email: params.email },
    metadata: { email: params.email },
  });
}

export function verifyCreemSignature(
  rawBody: string,
  signatureHeader: string | null,
  secret: string,
): boolean {
  if (!signatureHeader || !secret) return false;

  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  const received = signatureHeader.trim();

  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(received, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
