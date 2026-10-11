export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>This page didn't load</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      :root { color-scheme: dark; }
      body {
        margin: 0;
        min-height: 100svh;
        display: grid;
        align-content: center;
        padding: 2rem clamp(1.25rem, 3.2vw, 3.5rem);
        background: #0d0d0b;
        color: #ece8df;
        font: 400 16px/1.55 "Inter Tight", "Helvetica Neue", Arial, sans-serif;
        letter-spacing: -0.01em;
      }
      .meta {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 11px;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: #8a867c;
        margin: 0;
      }
      h1 { font-size: clamp(2rem, 6vw, 3.5rem); font-weight: 600; letter-spacing: -0.04em; margin: 1.25rem 0 0; }
      p.copy { color: rgba(236, 232, 223, 0.74); max-width: 42ch; margin: 1rem 0 0; }
      .actions { display: flex; flex-wrap: wrap; gap: 2rem; margin-top: 2.5rem; }
      a, button {
        font: inherit;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 12px;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: #ece8df;
        background: none;
        border: 0;
        padding: 0;
        cursor: pointer;
        text-decoration: underline;
        text-underline-offset: 4px;
        text-decoration-color: rgba(236, 232, 223, 0.3);
      }
      a:hover, button:hover { color: #ff4f1f; text-decoration-color: #ff4f1f; }
      a:focus-visible, button:focus-visible { outline: 1px solid #ff4f1f; outline-offset: 3px; }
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
