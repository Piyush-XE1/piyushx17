## Goal

A single-page 3D portfolio in the Emerald Prestige direction (deep emerald `#04261c` / `#0d7a5f`, gold `#c9a84c`, ivory `#f5f0e0`) that looks nothing like a template — plus a hidden edit mode so you can change all text, images, and list items directly on the site, with changes visible to every visitor.

## Design direction

- **Palette/typography**: dark emerald depth field, gold as the only accent, ivory text. Serif display headings (Cormorant) against a clean grotesk body — editorial and premium, not neon-gamer.
- **3D hero**: a slowly rotating faceted gold-and-glass form floating in an emerald fog, built with React Three Fiber. Reacts subtly to cursor movement, with a soft bloom glow.
- **Scroll experience**: the 3D object shifts pose and lighting as sections come into view; frosted glass panels for content that catch the gold light.
- **Motion**: gold hairline dividers that draw themselves in, letter-by-letter reveals on section titles, magnetic hover on buttons and project cards.
- **Performance/accessibility**: static gradient fallback if WebGL is unavailable, reduced-motion respected, mobile gets a lighter particle count.

## Sections

1. **Hero** — name, "First-year BTech CSE · AI enthusiast", scroll cue
2. **About** — short bio paragraph
3. **Projects** — cards for your two Lovable-built projects (image, title, description, tags, live/GitHub links); addable/removable
4. **Achievements** — timeline of accomplishments; addable/removable
5. **Skills** — grouped chips (languages, AI tools, CS skills); addable/removable
6. **Contact** — email plus social links

Since you didn't paste your specifics, v1 ships with realistic placeholder copy shaped exactly like the above — you then overwrite it in edit mode without spending chat credits.

## In-site editing

- A hidden route unlocks edit mode with a single shared password you choose. No accounts.
- Once unlocked, every text block becomes click-to-edit, every image gets a replace/upload control, and each list section gets add/remove/reorder.
- Save writes to the shared database, so all visitors see the update immediately. Nothing is stored per-browser.
- Locking it down later is a one-line change (remove the unlock route / require your account).

## Technical notes

- Lovable Cloud provides the database (content rows for hero/about/projects/achievements/skills/contact) and file storage for uploaded images.
- Reads are public and cached; writes go through server functions that verify the edit session — the password is never in the browser bundle, and the unlock flag lives in an encrypted httpOnly session cookie.
- 3D via `@react-three/fiber` + `@react-three/drei` + postprocessing, lazily loaded client-side only so SSR and SEO stay intact.
- Content loads server-side so the page is crawlable and social previews work; per-section head metadata included.
- Editing UI code is isolated so it can be removed or gated later without touching the public site.

## What I need from you (after approval, no rush)

- The shared edit password (or I generate one for you)
- Your real name, project names, and links — or just leave placeholders and type them in on the site
