import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Creem Payment Example — Next.js",
  description:
    "A minimal example showing how to integrate Creem checkout and webhooks.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-50 text-neutral-900 antialiased">
        {children}
      </body>
    </html>
  );
}
