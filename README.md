# Piyush Yadav — Portfolio

A typography-first developer portfolio with the energy of a cut-and-paste print zine: oversized
display type, serif interruptions, highlighter colours, paper scraps and asymmetric project spreads.
Built with TanStack Start, React 19, Tailwind CSS v4, GSAP ScrollTrigger and Lenis.

## Design system

- **Palette:** warm ivory `oklch(0.963 0.013 87)`, deep ink `oklch(0.19 0.006 80)`, cobalt
  `oklch(0.48 0.23 264)`, acid-lime highlighter, paprika-coral marks, muted ink and hairlines.
- **Typography:** Bebas Neue for loud condensed display, Instrument Serif for expressive italic
  interruptions, Space Grotesk for body and navigation, and local IBM Plex Mono for precise labels.
- **Layout:** a 1400px folio grid, fluid page gutters, split oversize wordmark, stamp-like section
  labels, cut-paper fact notes, asymmetric project spreads and outlined marquee type.

## Motion

All motion is defined in `src/lib/motion.ts` — one easing curve, three durations, and a set of
declarative primitives:

| Primitive | Behaviour |
| --- | --- |
| `useReveals` | Declarative scroll reveals. Tag an element with `data-rv="mask" / "fade" / "rule" / "image" / "stagger"` |
| `KineticHeading` | Splits display headings into per-word clip masks that rise in, then counter-drift against the scroll |
| `DotField` | Canvas-2D field of dots that ripples around the cursor, behind the About section |
| `useTilt` / `useMagnetic` | Pointer-driven 3D lean and magnetic pull, fine pointers only |
| `SmoothScroll` | Lenis inertia scroll driven by GSAP's ticker so scroll and tweens share one clock |

Reduced motion is handled at three levels: the `prefers-reduced-motion` media query, a `.js` class
on `<html>` so nothing is hidden when JS never mounts, and a `useMotionTier()` hook that returns
`"reduced"` so components can skip animation setup entirely.

## Content

Every fact, link, project and milestone lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).
Components are presentational only. **Project links are never fabricated:** an empty string renders
as "not available" rather than a dead URL, and every URL in that file has been checked to return 200.

## Structure

The single-page route keeps the portfolio flow:

1. Navigation
2. Hero
3. Marquee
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
- **Two stylesheets.** `styles.css` carries the Tailwind theme, tokens and base layer;
  `styles.refresh.css` is the editorial visual system and loads second. Reducing the duplication
  between them is the largest remaining refactor.
- `README-lovable` history: this project is connected to
  [Lovable](https://lovable.dev/projects/6a1e60e7-44f1-4078-a029-0f16bc67556c), which syncs from the
  connected branch. Avoid rewriting published git history.

**Live:** https://piyushx17.vercel.app
