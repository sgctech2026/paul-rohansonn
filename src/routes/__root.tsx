import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteHeader } from "@/components/SiteHeader";
import { ChronoLoader } from "@/components/ChronoLoader";
import { SiteFooter } from "@/components/SiteFooter";
import { ScrollMotion } from "@/components/ScrollMotion";
import { Interactive3D } from "@/components/Interactive3D";
import { LuxCursor, ScrollProgress } from "@/components/LuxCursor";
import { NewsletterPopup } from "@/components/NewsletterPopup";
import { BackToTop } from "@/components/BackToTop";
import { CartProvider } from "@/context/cart";
import { MISC } from "@/content/misc";
import { SITE_THEME } from "@/data/theme";

function NotFoundComponent() {
  return (
    <div className="pr-shell">
      <div className="pr-container flex flex-col items-center py-[200px] text-center">
        <p className="text-display-xl text-gunmetal">404</p>
        <h2 className="text-h2 pr-heading mt-6 text-pure-white">{MISC.notFound.heading}</h2>
        <p className="text-body mt-3 text-silver">{MISC.notFound.body}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/" className="pr-btn pr-btn-primary">
            {MISC.notFound.home}
          </Link>
          <Link to="/shop" className="pr-btn pr-btn-secondary">
            {MISC.notFound.shop}
          </Link>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-6 text-caption text-silver">
          <Link to="/shop" className="hover:text-platinum">
            Shop
          </Link>
          <Link to="/collection" className="hover:text-platinum">
            Collection
          </Link>
          <Link to="/heritage" className="hover:text-platinum">
            Heritage
          </Link>
          <Link to="/contact" className="hover:text-platinum">
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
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
      { title: "Paul Rohanson — Luxury Timepieces" },
      { name: "description", content: "Paul Rohanson luxury watches, crafted for the long run." },
      { property: "og:title", content: "Paul Rohanson — Luxury Timepieces" },
      {
        property: "og:description",
        content: "Paul Rohanson luxury watches, crafted for the long run.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@200;300;400;500&family=Archivo:wght@800&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme={SITE_THEME}>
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
      <CartProvider>
        <div className="flex min-h-screen flex-col bg-obsidian">
          <ChronoLoader />
          <SiteHeader />
          {/* pg-rhythm: every page shares one content width, section spacing and dividers */}
          <main className="pg-rhythm flex-1">
            {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
            <Outlet />
          </main>
          <SiteFooter />
          <ScrollMotion />
          <Interactive3D />
          <ScrollProgress />
          <LuxCursor />
          <NewsletterPopup />
          <BackToTop />
        </div>
      </CartProvider>
    </QueryClientProvider>
  );
}
