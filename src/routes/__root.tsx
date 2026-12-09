import { Outlet, Link, createRootRouteWithContext, useRouter } from "@tanstack/react-router";
import { HeadContent, Scripts } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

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
      <p className="hand-tag">Error 404</p>
      <h1 className="status-title">This page isn't here.</h1>
      <p className="status-copy">
        Either the link is wrong or I moved something and broke it. Everything else is one click
        back.
      </p>
      <Link to="/" className="squiggle status-link">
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
      <p className="hand-tag">Error</p>
      <h1 className="status-title">Something broke.</h1>
      <p className="status-copy">
        Try reloading. If it keeps happening the page really is broken, and I would want to hear
        about it.
      </p>
      <div className="status-actions">
        <button
          type="button"
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="squiggle status-link"
        >
          Reload
        </button>
        <a href="/" className="squiggle status-link">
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
      { name: "theme-color", content: "#F2EDE1" },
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
        href: "https://fonts.googleapis.com/css2?family=Anybody:ital,wdth,wght@0,50..150,100..900;1,50..150,100..900&family=Bricolage+Grotesque:opsz,wght@12..96,300..700&family=Caveat:wght@500;700&display=swap",
      },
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
