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
- **Project art:** the banners in `public/work` are real screens of each app, desktop and phone, on
  the app's own colours (LockIMG is native Android, so it uses its own doodle). Each has a 1600px and
  an 800px WebP; replace both when an app's design changes.
- **No backend.** This is a static content site. The unused Supabase client and its migration were
  removed; contact is by email and WhatsApp.
- **One stylesheet.** `src/styles.css` holds the whole design system, section by section.

**Live:** https://piyushx17.vercel.app
