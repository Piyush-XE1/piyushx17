export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>This page didn't load</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      :root { color-scheme: light; }
      body {
        margin: 0;
        min-height: 100svh;
        display: grid;
        align-content: center;
        padding: 2rem clamp(1.25rem, 3.2vw, 3.5rem);
        background: #f4f0e8;
        color: #171717;
        font: 400 16px/1.55 "Space Grotesk", "Helvetica Neue", Arial, sans-serif;
        letter-spacing: -0.01em;
      }
      .meta {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 11px;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: #77756f;
        margin: 0;
      }
      h1 { font-size: clamp(2rem, 6vw, 3.5rem); font-weight: 600; letter-spacing: -0.04em; margin: 1.25rem 0 0; }
      p.copy { color: #77756f; max-width: 42ch; margin: 1rem 0 0; }
      .actions { display: flex; flex-wrap: wrap; gap: 2rem; margin-top: 2.5rem; }
      a, button {
        font: inherit;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 12px;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: #171717;
        background: none;
        border: 0;
        padding: 0;
        cursor: pointer;
        text-decoration: underline;
        text-underline-offset: 4px;
        text-decoration-color: #d9d4ca;
      }
      a:hover, button:hover { color: #3155e7; text-decoration-color: #3155e7; }
      a:focus-visible, button:focus-visible { outline: 2px solid #3155e7; outline-offset: 3px; }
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
