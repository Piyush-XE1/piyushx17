# Piyush Yadav — Portfolio

A student's notebook for a developer portfolio. Off-white paper, black ink for print, a blue
ballpoint for everything written by hand, and one marigold highlighter. Built with TanStack Start
and React 19, with no animation library: every movement is CSS.

## Design system

- **Colours:** paper `#f6f2e9`, ink `#16171a`, ballpoint blue `#2340d8`, marigold `#ffb81c`.
  Dark sections are the same ink, flipped; the toolkit is a blueprint in the ballpoint blue.
  Nothing else.
- **Type:** Bricolage Grotesque for print, Caveat for the pen. Both are self-hosted in
  `src/assets/fonts`, subset to Latin; a character outside it falls back to a system font.
- **Hand-made bits:** doodles (`<Doodle>`) are SVG strokes with `pathLength="1"`, so one
  dash-offset transition draws any of them. `*asterisks*` in the copy become a highlighter stroke
  (`.hl`) or a handwritten word (`.pen`).
- **Illustrations:** `Sketches.tsx` holds every drawing in one language, a ballpoint outline with a
  marigold block slightly out of register. It also generates the torn paper edges.
- **Project art:** the SVG banners in `public/work` are still until loaded as
  `banner.svg#play`, then play one short cycle. `useLiveArt` plays one at a time: the print under the
  mouse, or on touch the one mid-screen.

## Motion

Anything that loops animates only `transform` or `opacity`, so the compositor runs it off the main
thread and it stays smooth on mid-range phones. Strokes and wipes (`stroke-dashoffset`, `clip-path`)
play once. No blend modes, backdrop blur, smooth-scroll library or scroll-linked script. Scrolling is
native. The page's own script only runs while a mouse is moving. Depth on scroll (the name parting,
ribbons sliding, sketches floating) uses native CSS scroll timelines, and looping scenes pause off
screen, so a page at rest does no work.

| Piece    | Behaviour                                                                                                                                 |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Hero     | Guides are ruled, the name is sketched in ballpoint, then inked. A paper plane flies in. The cursor leaves a fading ink line (`InkTrail`) |
| Stickers | Stuck to a drawn laptop; drag to peel them off, double-click to put one back (wide screens)                                               |
| Reveals  | `useRevealObserver` adds `.is-in` to `[data-reveal]` once; the stylesheet decides what that looks like                                    |
| Headings | Words land one by one, then the handwritten word is written in and underlined                                                             |
| Ribbon   | Two crossed bands on CSS loops, paused while off screen                                                                                   |
| About    | An ID badge swings in on its lanyard                                                                                                      |
| Work     | A camera flashes; prints land and develop, then get stamped. `useTilt` leans any `[data-tilt]` card toward the mouse                      |
| Journey  | The notebook's cover flips open and the page is written line by line, with a margin drawing per year                                      |
| Toolkit  | Paper tags swing from their holes on a blueprint                                                                                          |
| Contact  | A plane crosses the night sky to an airmail postcard; "Copy email" answers with a rubber stamp and paper scraps                           |
| Menu     | On phones, a blot of ink spreads from the button                                                                                          |
| Footer   | The signature writes itself                                                                                                               |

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
bun install
bun run dev        # vite dev on :8080
bun run typecheck  # tsc --noEmit
bun run lint       # eslint
bun run build      # production build
bun run preview    # serve that build on :3000
```

The build is plain Vite, TanStack Start and Nitro (`vite.config.ts`). Nitro detects Vercel and builds
for it; anywhere else it produces a Node server in `.output`, so the site can be hosted elsewhere.

`tsconfig` runs with `noUnusedLocals` and `noUnusedParameters` enabled, so dead code fails the
typecheck rather than accumulating.

## Notes

- **No backend.** This is a static content site. The unused Supabase client and its migration were
  removed; contact is by email and WhatsApp.
- **One stylesheet.** `src/styles.css` holds the whole design system, section by section.

**Live:** https://piyushx17.vercel.app
