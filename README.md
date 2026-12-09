# Piyush Yadav — Portfolio

A risograph-printed zine for a developer portfolio. Warm paper, two fluorescent spot inks that
overprint into violet, a yellow highlighter, pencilled margin notes, and display type that stretches
and squeezes under your cursor. Built with TanStack Start, React 19, GSAP ScrollTrigger and Lenis.

## Design system

- **Inks:** paper `#f2ede1`, riso pink `#ff48b0`, riso aqua `#5ec8e5` (pink over aqua multiplies
  into the violet of every headline), riso blue `#0078bf`, yellow `#ffe800`, black `#1d1b19`.
- **Type:** Anybody (variable width 50–150 and weight 100–900) for display, Bricolage Grotesque for
  reading, Caveat for handwritten notes.
- **Two-plate text:** `<Riso>` and `<Letters>` print text in pink and lay a second aqua plate over
  it with CSS (`::after` from `data-ink`), so the words exist once in the DOM.

## Motion

| Piece | Behaviour |
| --- | --- |
| Ink drift (`SmoothScroll`) | Scroll speed sets `--mis`, the offset between the two ink plates: fast scrolling misregisters the whole page, rest snaps it back |
| Hero name | Letters print in squeezed and out of register, breathe toward the cursor (`usePointerStretch`), and pull apart as you scroll away |
| `StampHeading` | Section titles land word by word like a rubber stamp |
| Ribbons | Two crossing ink bands; scroll speed throws them, scroll direction flips them |
| About | The lede inks itself in as it scrolls; highlighted phrases get a marker sweep |
| Work | A pinned, sideways run of posters on wide screens; stacked on phones |
| Journey | A sticky date stamp whose digit wheels roll to each entry's year |
| Toolkit | Hovered words swell to the widest, heaviest cut while their row squeezes (pure CSS) |
| Contact | Letters breathe toward the cursor; "Copy email" answers with a stamp and paper scraps |
| Stickers | Draggable paper stickers on the hero (wide screens with a mouse) |

Reduced motion turns all of it off: no smooth scroll, no drift, everything in its final state.
Hidden starting states only apply under `html.js`, so nothing is trapped invisible without
JavaScript.

## Content

Every fact, link, project and milestone lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).
Components are presentational only. **Project links are never fabricated:** an empty string renders
as "not available" rather than a dead URL, and every URL in that file has been checked to return 200.

## Structure

The single-page route keeps the portfolio flow:

1. Navigation
2. Hero
3. Ribbons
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
