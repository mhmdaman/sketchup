import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>SKP Viewer — GLB Model Viewer</title>
        <meta
          name="description"
          content="Production-ready GLB model viewer. Load and inspect 3D models with orbit controls and auto-framing."
        />
        <Meta />
        <Links />
      </head>
      <body className="bg-zinc-950 text-zinc-100 overflow-hidden">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="flex items-center justify-center h-screen bg-zinc-950">
      <div className="bg-zinc-900 border border-zinc-800 p-8 max-w-lg">
        <h1 className="font-mono text-sm text-red-400 uppercase tracking-widest mb-2">
          {message}
        </h1>
        <p className="font-mono text-sm text-zinc-300">{details}</p>
        {stack && (
          <pre className="mt-4 p-4 bg-zinc-950 border border-zinc-800 overflow-x-auto">
            <code className="font-mono text-xs text-zinc-500">{stack}</code>
          </pre>
        )}
      </div>
    </main>
  );
}
