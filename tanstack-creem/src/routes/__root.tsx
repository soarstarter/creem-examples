import {
  createRootRoute,
  HeadContent,
  Link,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Creem Payment Example — TanStack Start" },
      {
        name: "description",
        content:
          "A minimal example showing how to integrate Creem checkout and webhooks with TanStack Start.",
      },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function NotFoundComponent() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-16">
      <div className="mx-auto max-w-md text-center">
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-neutral-500">
          404
        </p>
        <h1 className="mb-2 text-3xl font-bold">Page not found</h1>
        <p className="mb-8 text-neutral-600">
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-xl bg-brand px-4 py-2 text-sm font-medium text-neutral-900 transition hover:bg-brand-hover"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}

function RootComponent() {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen antialiased">
        <Outlet />
        <Scripts />
      </body>
    </html>
  );
}
