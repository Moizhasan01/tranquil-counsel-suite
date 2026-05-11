import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { MobileCTA } from "../components/MobileCTA";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-warm-white px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow mb-3">Error 404</p>
        <h1 className="font-display text-5xl text-brown-dark" style={{ fontWeight: 600 }}>
          Page not found
        </h1>
        <p className="mt-4 text-text-muted">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-8">
          <Link to="/" className="btn-primary">Return Home</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-warm-white px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl text-brown-dark" style={{ fontWeight: 600 }}>
          Something went wrong
        </h1>
        <p className="mt-3 text-sm text-text-muted">{error.message}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="btn-primary"
          >
            Try again
          </button>
          <a href="/" className="btn-outline-gold">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "McClendon Law Office — Attorney LaTri-c-ea McClendon, Esq." },
      {
        name: "description",
        content:
          "Boutique Rhode Island law firm offering family law, estate planning, personal injury, expungement, traffic, and federal court monitoring services.",
      },
      { property: "og:title", content: "McClendon Law Office" },
      { property: "og:description", content: "Clarity. Compassion. Strategic Advocacy." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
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

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen flex flex-col bg-warm-white">
        <Navbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <MobileCTA />
      </div>
    </QueryClientProvider>
  );
}
