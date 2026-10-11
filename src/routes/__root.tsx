import { Outlet, Link, createRootRouteWithContext, useRouter } from "@tanstack/react-router";
import { HeadContent, Scripts } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import refreshCss from "../styles.refresh.css?url";
import { portfolio } from "../data/portfolio";
import { reportLovableError } from "../lib/lovable-error-reporting";

/**
 * Boot script: marks the document as JS-capable so reveal animations can start
 * from a hidden state without a flash of unstyled content — and strips that
 * class again if the app never mounts, so content is never trapped invisible.
 * Skipped entirely under prefers-reduced-motion: motion off means nothing hides.
 */
const BOOT_SCRIPT = `(function(){try{
var d=document.documentElement;
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
d.classList.add('js');
window.__pxMounted=false;
setTimeout(function(){if(!window.__pxMounted)d.classList.remove('js');},2500);
}catch(e){}})();`;

function NotFoundComponent() {
  return (
    <div className="frame flex min-h-svh flex-col justify-center py-24">
      <p className="meta">Error 404</p>
      <h1 className="dsp dsp-1 mt-6">This page isn't here.</h1>
      <p className="body-copy mt-6 max-w-[42ch]">
        The link is broken or the page moved. Everything else is one click away.
      </p>
      <Link to="/" className="ulink meta-12 mt-10 self-start text-paper">
        Back to the homepage
      </Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  const router = useRouter();

  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="frame flex min-h-svh flex-col justify-center py-24">
      <p className="meta">Error</p>
      <h1 className="dsp dsp-1 mt-6">Something broke.</h1>
      <p className="body-copy mt-6 max-w-[42ch]">
        Reload to try again — if it keeps happening, the page is genuinely broken and I'd like to
        know.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-8">
        <button
          type="button"
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="ulink meta-12 text-paper"
        >
          Reload
        </button>
        <a href="/" className="ulink meta-12 text-muted">
          Go home
        </a>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<object>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: portfolio.identity.name },
      { name: "theme-color", content: "#F5F2EB" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Instrument+Serif:ital@0;1&family=Space+Grotesk:wght@300;400;500;600;700&display=swap",
      },
      {
        rel: "preload",
        href: "/fonts/ibm-plex-mono-latin-400-normal.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: refreshCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "alternate icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
