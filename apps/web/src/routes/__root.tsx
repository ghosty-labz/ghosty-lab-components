import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import appCss from "../styles/app.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Ghosty Lab — Component Library" },
      {
        name: "description",
        content: "A React + Tailwind component library, documented and on display.",
      },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootDocument,
  component: RootLayout,
});

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootLayout() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-ghost-200">
        <nav className="mx-auto flex max-w-4xl items-center gap-6 px-6 py-4">
          <Link to="/" className="font-semibold text-ghost-950">
            Ghosty Lab
          </Link>
          <Link
            to="/components"
            className="text-sm text-ghost-600 hover:text-ghost-900"
            activeProps={{ className: "text-sm text-ghost-900 font-medium" }}
          >
            Components
          </Link>
        </nav>
      </header>
      <main className="mx-auto max-w-4xl px-6 py-12">
        <Outlet />
      </main>
    </div>
  );
}
