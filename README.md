# Piyush Yadav — Portfolio

A typography-led developer portfolio with an editorial visual system, asymmetric layouts and restrained motion. Built with TanStack Start, React 19, Tailwind CSS v4, GSAP ScrollTrigger and Lenis.

## Design system

- **Palette:** warm ivory `#F4F0E8`, deep ink `#171717`, electric cobalt `#3155E7`, muted text `#77756F` and hairlines `#D9D4CA`.
- **Typography:** self-hosted Space Grotesk, DM Serif Display and IBM Plex Mono. Font files and their licenses live in `public/fonts/`.
- **Layout:** oversized fluid type, a twelve-column editorial grid, thin rules and deliberately asymmetric section compositions.
- **Motion:** shared reveal primitives in `src/lib/motion.ts`, GSAP ScrollTrigger for one-time entrances, a lightweight canvas response in the hero, and CSS-only marquee/hover details.
- **Accessibility:** visible keyboard focus, semantic landmarks, modal focus management, native cursor preserved, no-JS-readable reveal states and a complete `prefers-reduced-motion` path.

## Content

Portfolio facts, navigation, project records, milestones, toolkit entries and contact destinations live in [`src/data/portfolio.ts`](src/data/portfolio.ts).

The selected work uses real public project information and repositories. Project visuals in `public/work/` are sourced from those projects' existing assets. An empty URL or email is rendered honestly as unavailable instead of being replaced with a fabricated destination.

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
