# Piyush Yadav — Portfolio

A student's notebook for a developer portfolio. Off-white paper, black ink for print, a blue
ballpoint for everything written by hand, and one marigold highlighter. Built with TanStack Start
and React 19, with no animation library: every movement is CSS.

## Design system

- **Colours:** paper `#f6f2e9`, ink `#16171a`, ballpoint blue `#2340d8`, marigold `#ffb81c`.
  Dark sections are the same ink, flipped. Nothing else.
- **Type:** Bricolage Grotesque for print, Caveat for the pen.
- **Hand-made bits:** doodles (`<Doodle>`) are SVG strokes with `pathLength="1"`, so one
  dash-offset transition draws any of them. `*asterisks*` in the copy become a highlighter stroke
  (`.hl`) or a handwritten word (`.pen`).

## Motion

Only `transform` (`translate` / `rotate` / `scale`) and `opacity` animate, so the compositor runs
it off the main thread and it stays smooth on mid-range phones. No blend modes, filters, backdrop
blur, smooth-scroll library or scroll-linked script. Scrolling is native.

| Piece    | Behaviour                                                                                                                                                       |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hero     | The name rises out of a mask, "hi, I'm" is written in with an arrow, the highlighter sweeps, the sticky note drops. CSS keyframes, so it plays from first paint |
| Reveals  | `useRevealObserver` adds `.is-in` to `[data-reveal]` once; the stylesheet decides what that looks like                                                          |
| Headings | Printed words fade up, then the handwritten word is written in                                                                                                  |
| Ribbon   | One ink band on a CSS loop, paused while off screen                                                                                                             |
| Work     | Taped polaroids that settle into place; straighten and lift on hover                                                                                            |
| Journey  | A ruled notebook page, written line by line; the latest year gets circled                                                                                       |
| Toolkit  | Paper tags tossed onto the page, straightening under the cursor                                                                                                 |
| Contact  | A postcard; "Copy email" answers with a rubber stamp and paper scraps                                                                                           |
| Footer   | The signature writes itself                                                                                                                                     |
| Stickers | Draggable stickers beside the name (wide screens with a mouse)                                                                                                  |

Reduced motion turns all of it off. Hidden starting states only apply under `html.js`, so nothing is
trapped invisible without JavaScript.

## Content

Every fact, link, project and milestone lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).
Components are presentational only. **Project links are never fabricated:** an empty string renders
as "not available" rather than a dead URL, and every URL in that file has been checked to return 200.

## Structure

The single-page route keeps the portfolio flow:

1. Navigation
2. Hero
3. Ribbon
4. About
5. Selected work
6. Journey
7. Toolkit
8. Contact
9. Footer

Reusable components live in `src/components/portfolio/`; routing is in `src/routes/`.

## Development

```sh
npm install
npm run dev        # vite dev on :8080
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
npm run build      # production build
```

`tsconfig` runs with `noUnusedLocals` and `noUnusedParameters` enabled, so dead code fails the
typecheck rather than accumulating.

## Notes

- **No backend.** This is a static content site. The unused Supabase client and its migration were
  removed; contact is by email and WhatsApp.
- **One stylesheet.** `src/styles.css` holds the whole design system, section by section.
- `README-lovable` history: this project is connected to
  [Lovable](https://lovable.dev/projects/6a1e60e7-44f1-4078-a029-0f16bc67556c), which syncs from the
  connected branch. Avoid rewriting published git history.

**Live:** https://piyushx17.vercel.app
