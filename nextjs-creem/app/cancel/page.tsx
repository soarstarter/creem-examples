import { CircleX } from "lucide-react";
import Link from "next/link";

export default function CancelPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-16">
      <div className="mx-auto max-w-md text-center">
        <div className="mb-6 flex justify-center">
          <CircleX className="size-16 text-neutral-400" />
        </div>
        <h1 className="mb-2 text-3xl font-bold">Payment canceled</h1>
        <p className="mb-8 text-neutral-600">You can try again anytime.</p>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-xl bg-brand px-4 py-2 text-sm font-medium text-neutral-900 transition hover:bg-brand-hover"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
