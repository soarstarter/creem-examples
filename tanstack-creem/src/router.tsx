import { createRouter as createTanStackRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

// Keep all search-param values as raw strings (matches Next.js / native
// URLSearchParams behavior). The default `JSON.parse`-based parser loses
// precision on numeric-looking strings longer than 16 digits (e.g. our
// 20-digit orderNo `YYYYMMDDHHmmss + 6-digit random`), so `?orderId=20...`
// would arrive as a corrupted Number.
function parseSearch(search: string): Record<string, unknown> {
  return Object.fromEntries(new URLSearchParams(search));
}

function stringifySearch(search: Record<string, unknown>): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(search)) {
    if (value != null) params.set(key, String(value));
  }
  const str = params.toString();
  return str ? `?${str}` : "";
}

export function getRouter() {
  return createTanStackRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: "intent",
    parseSearch,
    stringifySearch,
  });
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
