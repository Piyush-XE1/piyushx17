import { Outlet, Link, createRootRouteWithContext, useRouter } from "@tanstack/react-router";
import { HeadContent, Scripts } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import bricolage from "../assets/fonts/bricolage-grotesque.woff2?url";
import caveat from "../assets/fonts/caveat.woff2?url";
import appCss from "../styles.css?url";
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
    <div className="wrap status-page">
      <p className="note">error 404</p>
      <h1 className="status-title">This page isn't here.</h1>
      <p className="status-copy">
        Wrong link, or I moved something. Everything else is one click back.
      </p>
      <Link to="/" className="pen-link status-link">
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
    <div className="wrap status-page">
      <p className="note">error</p>
      <h1 className="status-title">Something broke.</h1>
      <p className="status-copy">
        Try reloading. If it keeps happening, I'd like to hear about it.
      </p>
      <div className="status-actions">
        <button
          type="button"
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="pen-link status-link"
        >
          Reload
        </button>
        <a href="/" className="pen-link status-link">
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
      { name: "theme-color", content: "#F6F2E9" },
    ],
    links: [
      // both faces are on screen from the first frame, so fetch them with the CSS
      ...[bricolage, caveat].map((href) => ({
        rel: "preload",
        href,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous" as const,
      })),
      { rel: "stylesheet", href: appCss },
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
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
