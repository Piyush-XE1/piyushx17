# Piyush Yadav — Portfolio

A typography-first developer portfolio with the energy of a cut-and-paste print zine: oversized display type, serif interruptions, highlighter colors, paper scraps and asymmetric project spreads. Built with TanStack Start, React 19, Tailwind CSS v4, GSAP ScrollTrigger and Lenis.

## Design system

- **Palette:** warm ivory `oklch(0.963 0.013 87)`, deep ink `oklch(0.19 0.006 80)`, cobalt `oklch(0.48 0.23 264)`, acid-lime highlighter, paprika-coral marks, muted ink and hairlines.
- **Typography:** Bebas Neue for loud condensed display, Instrument Serif for expressive italic interruptions, Space Grotesk for body and navigation, and local IBM Plex Mono for precise labels.
- **Layout:** a 1400px folio grid, 48px fluid page gutters, split oversize wordmark, stamp-like section labels, cut-paper fact notes, asymmetric project spreads and outlined marquee type.
- **Motion:** page motion runs automatically by default, with shared reveal primitives in `src/lib/motion.ts`, GSAP ScrollTrigger, shallow artwork parallax, image-only project hover movement and a compact ticker. Operating-system reduced-motion preferences disable transitions and marquee motion.
- **Accessibility:** visible keyboard focus, semantic landmarks, modal focus management, native cursor preserved, no-JS-readable reveal states and a complete `prefers-reduced-motion` path.

## Content

Portfolio facts, navigation, project records, milestones, toolkit entries and contact destinations live in [`src/data/portfolio.ts`](src/data/portfolio.ts).

The selected work uses real project information and working destinations. Each project has a dedicated local banner in `public/work/`: SkillSync uses its product mark, The Wandering Nomads pairs its public-repository hero photo with a typographic reconstruction of its supplied hiking wordmark, Orator's vector banner echoes its supplied neon-wave logo, and CampusConnect uses a radar-screen illustration. Prototype and working-title labels remain explicit; empty destinations are rendered as unavailable rather than fabricated.

## Structure

The single-page route keeps the portfolio flow:

1. Navigation
2. Hero
3. Moving typography
4. About
5. Selected work
6. Milestones
7. Toolkit
8. Contact
9. Footer

Reusable portfolio components live in `src/components/portfolio/`; routing remains in `src/routes/`.

## Development

```sh
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```

**Live app:** https://piyushx17.lovable.app

This project remains connected to [Lovable](https://lovable.dev/projects/6a1e60e7-44f1-4078-a029-0f16bc67556c).
