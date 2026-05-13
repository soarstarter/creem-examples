import { createFileRoute, Link } from "@tanstack/react-router";
import { CircleCheck } from "lucide-react";

export const Route = createFileRoute("/success")({
  validateSearch: (search: Record<string, unknown>) => ({
    orderId: typeof search.orderId === "string" ? search.orderId : "",
  }),
  component: SuccessPage,
});

function SuccessPage() {
  const { orderId } = Route.useSearch();

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-16">
      <div className="mx-auto max-w-md text-center">
        <div className="mb-6 flex justify-center">
          <CircleCheck className="size-16 text-green-500" />
        </div>
        <h1 className="mb-2 text-3xl font-bold">Payment successful</h1>
        <p className="mb-6 text-neutral-600">Thank you for your purchase.</p>
        {orderId && (
          <p className="mb-8 text-sm text-neutral-500">Order: {orderId}</p>
        )}
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-900 transition hover:bg-neutral-50"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
