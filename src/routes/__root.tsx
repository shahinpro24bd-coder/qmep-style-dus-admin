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
import { Suspense, lazy, useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteLayout } from "@/components/site/Layout";
import { useRouterState } from "@tanstack/react-router";
// Toasts are admin-only; keep sonner out of the public bundle.
const Toaster = lazy(() => import("@/components/ui/sonner").then((m) => ({ default: m.Toaster })));
import { applyContent } from "@/lib/cms";
import { getSiteContent } from "@/lib/cms.functions";
import type { SiteContent } from "@/lib/cms";
import { preloadSiteImages, predecodeImages } from "@/lib/preload-images";
import { serviceImageUrls } from "@/lib/site";
import { featuredProjectImageUrls } from "@/lib/projects";

function NotFoundComponent() {
  return (
    <div className="band py-5">
      <div className="container text-center">
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <i className="fa fa-exclamation-triangle display-1 text-primary" aria-hidden="true"></i>
            <h1 className="display-1">404</h1>
            <h2 className="mb-4">Page Not Found</h2>
            <p className="mb-4">The page you're looking for doesn't exist or has been moved.</p>
            <Link className="btn btn-primary py-3 px-5" to="/">Go back to home</Link>
          </div>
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
      { title: "Page Not Found | QMEP" },
      { name: "description", content: "QMEP is an MEP contracting company in Dubai since 2007, delivering turnkey Mechanical, Electrical, Plumbing, Fire Protection, ELV/BMS and Interior Fit-Out solutions across the UAE." },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "MEP Contractor in Dubai Since 2007 | QMEP" },
      { property: "og:description", content: "Turnkey MEP, Fire Protection, ELV and Interior Fit-Out contractor in Dubai, UAE since 2007." },
      { property: "og:image", content: "https://www.qmep.ae/media/hero-qmep-worker-poster.webp" },
      { property: "og:image:type", content: "image/webp" },
      { property: "og:image:width", content: "1920" },
      { property: "og:image:height", content: "1080" },
      { property: "og:image:alt", content: "QMEP MEP engineer at work in Dubai" },
      { property: "og:url", content: "https://www.qmep.ae/" },
      { property: "og:site_name", content: "QMEP" },
      { property: "og:locale", content: "en_AE" },
      { name: "keywords", content: "MEP contractor UAE, MEP contractor Dubai, MEP company UAE, mechanical electrical plumbing Dubai, fire protection Dubai, interior fit out Dubai" },
      { name: "robots", content: "noindex, follow" },
      { name: "geo.region", content: "AE-DU" },
      { name: "geo.placename", content: "Dubai" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "MEP Contractor in Dubai Since 2007 | QMEP" },
      { name: "twitter:description", content: "Turnkey MEP, Fire Protection, ELV and Interior Fit-Out contractor in Dubai, UAE since 2007." },
      { name: "twitter:image", content: "https://www.qmep.ae/media/hero-qmep-worker-poster.webp" },
      { name: "theme-color", content: "#0a1f44" },
    ],
    links: [


      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" },
      { rel: "stylesheet", href: "/vendor/google-fonts.css?v=2" },
      { rel: "preload", href: "/vendor/fonts/28b4864697d34d13.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "preload", href: "/vendor/fonts/85b74afe32cc8c7c.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "/vendor/font-awesome.css?v=2" },
      { rel: "stylesheet", href: "/vendor/bootstrap.min.css?v=2" },
      { rel: "stylesheet", href: "/vendor/template.css?v=2" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon-v2.ico", sizes: "16x16 32x32 48x48" },
      { rel: "icon", href: "/favicon-v2.png", type: "image/png", sizes: "512x512" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon-v2.png", sizes: "180x180" },
    ],
  }),
  // A dropped connection (e.g. while the preview reloads) must not blank the site: fall back to built-in content.
  loader: () => getSiteContent().catch((): SiteContent => ({})),
  staleTime: 5 * 60_000,
  shouldReload: false,
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context":"https://schema.org","@type":"LocalBusiness","@id":"https://www.qmep.ae/#business","name":"QMEP Electromechanical and Interior Works LLC","url":"https://www.qmep.ae/","telephone":"+971 4 229 7339","email":"info@qmep.ae","foundingDate":"2007","logo":"https://www.qmep.ae/media/qmep-logo.png","image":"https://www.qmep.ae/media/hero-qmep-worker-poster.webp","sameAs":["https://facebook.com/people/QMEP-Electromechanical-And-Interior-Works-LLC/61597506310391/","https://youtube.com/@qmepuae"],"openingHours":"Mo-Sa 08:00-18:00","openingHoursSpecification":{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],"opens":"08:00","closes":"18:00"},"address":{"@type":"PostalAddress","streetAddress":"Office 101-519, Hor Al Anz, Deira, P.O. Box 66916","addressLocality":"Dubai","addressCountry":"AE"},"areaServed":["Dubai","Abu Dhabi","Sharjah","Ajman","Ras Al Khaimah","Fujairah","Umm Al Quwain","United Arab Emirates"],"description":"Turnkey Mechanical, Electrical, Plumbing, Fire Protection, ELV/BMS and Interior Fit-Out contractor in Dubai, UAE since 2007.","makesOffer":{"@type":"OfferCatalog","name":"MEP Services","itemListElement":["MEP Contracting","HVAC","Electrical","Plumbing","Fire & Life Safety","ELV/BMS","Interior Fit-Out","AMC Maintenance"].map((n)=>({"@type":"Offer","itemOffered":{"@type":"Service","name":n}}))}})}} />
      </head>
      <body>
        <noscript><p style={{padding:"12px 16px",textAlign:"center"}}>JavaScript is off — page content is readable, but the menu, forms and chat need JavaScript. Call +971 4 229 7339 or WhatsApp +971 58 593 3214.</p></noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const content = Route.useLoaderData();
  applyContent(content);
  useEffect(() => {
    const extra = JSON.stringify(content ?? {}).match(/\/api\/public\/img\/[\w.-]+/g) ?? [];
    preloadSiteImages(Array.from(new Set(extra)));
    const path = window.location.pathname;
    if (path === "/" || path.startsWith("/services") || path.startsWith("/projects")) {
      predecodeImages([...serviceImageUrls, ...featuredProjectImageUrls]);
    }
  }, [content]);
  const router = useRouter();
  useEffect(() => {
    // Warm other pages' code only when the browser is truly idle, one page
    // at a time, so parsing those chunks never creates long tasks while the
    // visitor is scrolling the first screen. Skipped on data-saver / 2G.
    const conn = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn?.saveData || conn?.effectiveType === "2g" || conn?.effectiveType === "slow-2g") return;
    const pages = ["/about", "/services", "/projects", "/careers", "/amc", "/industries", "/contact"] as const;
    let cancelled = false;
    let timer = 0;
    const warm = (i: number) => {
      if (cancelled || i >= pages.length) return;
      const next = () => { timer = window.setTimeout(() => warm(i + 1), 600); };
      router.preloadRoute({ to: pages[i] }).then(next, next);
    };
    const start = () => warm(0);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(start, { timeout: 6000 });
      return () => { cancelled = true; window.cancelIdleCallback?.(id); window.clearTimeout(timer); };
    }
    timer = window.setTimeout(start, 4000);
    return () => { cancelled = true; window.clearTimeout(timer); };
  }, [router]);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const bare = path.startsWith("/admin") || path.startsWith("/auth");

  return (
    <QueryClientProvider client={queryClient}>
      {bare ? <Outlet /> : (
        <SiteLayout>
          <Outlet />
        </SiteLayout>
      )}
      {bare && (
        <Suspense fallback={null}>
          <Toaster richColors position="top-center" />
        </Suspense>
      )}
    </QueryClientProvider>
  );
}
