# Portfolio — "Editorial terminal"

A portfolio for Piyush: printed-tech-zine typography on a code-editor grid. One accent colour, hard hairline rules, masked type reveals and one interactive dot field. Built with TanStack Start (React 19 + Vite) and Tailwind CSS v4, with GSAP ScrollTrigger and Lenis for motion.

- **Colour / type / rhythm** live in one place: design tokens in `src/styles.css` (`@theme`). Background `#0D0D0B`, text `#ECE8DF`, muted `#8A867C`, one accent `#FF4F1F`, hairlines at 12% — plus Inter Tight (display), Instrument Serif (emphasis), JetBrains Mono (metadata).
- **Motion system** lives in `src/lib/motion.ts`: one easing (`cubic-bezier(0.22, 1, 0.36, 1)`, as a CSS token *and* a GSAP CustomEase), three durations (0.6 / 0.8 / 1.1s), declarative reveals via `data-rv="mask|fade|rule"`, `useMagnetic()`, the intro handshake and the shared scroll API.
- **Reduced motion**: `prefers-reduced-motion: reduce` turns off smooth scroll, the canvas, the intro, the custom cursor and every transform — content appears as-is.

## Editing the content

**All site content lives in one file: [`src/data/portfolio.ts`](src/data/portfolio.ts).**

Anything marked `[REPLACE]` on the page is a placeholder waiting for real content — the contact email, both project titles/descriptions, their images (`public/` + the `image` field), links and the three Log entries.

Open it, change any text/link/number, save — the site updates. You can add or remove projects, milestones, skills and links by copying/deleting entries in the arrays.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://piyushx17.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/6a1e60e7-44f1-4078-a029-0f16bc67556c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
