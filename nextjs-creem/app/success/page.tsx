import { CircleCheck } from "lucide-react";
import Link from "next/link";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ orderId?: string }>;
}) {
  const { orderId } = await searchParams;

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
          href="/"
          className="inline-flex items-center justify-center rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-900 transition hover:bg-neutral-50"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
