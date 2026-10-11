export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>This page didn't load</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Space+Grotesk:wght@300;400;500&display=swap" rel="stylesheet" />
    <style>
      :root { color-scheme: light; }
      body {
        margin: 0;
        min-height: 100svh;
        display: grid;
        align-content: center;
        padding: 2rem clamp(1.25rem, 3.43vw, 3rem);
        background: #f5f2eb;
        background: oklch(0.963 0.013 87);
        color: #1d1f21;
        color: oklch(0.19 0.006 80);
        font: 400 16px/1.6 "Space Grotesk", Arial, sans-serif;
      }
      .meta {
        font: 400 10px/1.6 "Space Grotesk", Arial, sans-serif;
        letter-spacing: 0;
        text-transform: uppercase;
        color: #6e6d68;
        margin: 0;
      }
      h1 {
        max-width: 14ch;
        font: 400 clamp(2.5rem, 6vw, 4.5rem)/0.95 "Instrument Serif", Georgia, serif;
        letter-spacing: -0.035em;
        margin: 1.25rem 0 0;
      }
      p.copy { color: #6e6d68; max-width: 52ch; margin: 1rem 0 0; line-height: 1.8; }
      .actions { display: flex; flex-wrap: wrap; gap: 1.5rem; margin-top: 2.5rem; }
      a, button {
        font: 400 12px/1.5 "IBM Plex Mono", ui-monospace, monospace;
        color: #1d1f21;
        background: none;
        border: 0;
        padding: 0 0 0.3rem;
        border-bottom: 1px solid currentColor;
        cursor: pointer;
        text-decoration: none;
      }
      a:hover, button:hover { color: #2554d7; }
      a:focus-visible, button:focus-visible { outline: 2px solid #2554d7; outline-offset: 4px; }
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after { scroll-behavior: auto !important; transition: none !important; }
      }
    </style>
  </head>
  <body>
    <p class="meta">Error</p>
    <h1>This page didn't load</h1>
    <p class="copy">Something went wrong on our end. Reload to try again, or head back to the homepage.</p>
    <div class="actions">
      <button onclick="location.reload()">Reload</button>
      <a href="/">Go home</a>
    </div>
  </body>
</html>`;
}
