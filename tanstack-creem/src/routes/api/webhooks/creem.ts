import { createFileRoute } from "@tanstack/react-router";
import { verifyCreemSignature } from "@/lib/creem";

export const Route = createFileRoute("/api/webhooks/creem")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secret = process.env.CREEM_WEBHOOK_SECRET;
        if (!secret) {
          console.error("[creem-webhook] CREEM_WEBHOOK_SECRET is not configured");
          return new Response("Webhook secret not configured", { status: 500 });
        }

        const rawBody = await request.text();
        const signature = request.headers.get("creem-signature");

        if (!verifyCreemSignature(rawBody, signature, secret)) {
          return new Response("Invalid signature", { status: 401 });
        }

        let event: { eventType?: string; object?: unknown };
        try {
          event = JSON.parse(rawBody);
        } catch {
          return new Response("Invalid JSON", { status: 400 });
        }

        switch (event.eventType) {
          case "checkout.completed":
            console.log("[creem-webhook] checkout.completed:", event.object);
            // TODO: Update your database here.
            // TODO: Grant access to the purchased product here.
            break;
          case "subscription.paid":
            console.log("[creem-webhook] subscription.paid:", event.object);
            // TODO: Update your user's subscription in your database.
            break;
          default:
            console.log("[creem-webhook] unhandled event:", event.eventType);
        }

        return new Response("ok", { status: 200 });
      },
    },
  },
});
