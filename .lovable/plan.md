## Goal

Swap the current floating monolith for a **Liquid Gold Ribbon** background, tuned as a **subtle backdrop** so text and glass panels stay the hero.

## The look

- A slow-morphing gold-and-emerald ribbon/blob surface drifting behind the content, warping gently toward the cursor — molten, organic, never busy.
- Fine gold dust particles drifting around it at low density and low opacity.
- Deep emerald fog and a soft vignette keep the edges dark so headline text keeps contrast.
- Bloom kept low so the gold glows without washing out the ivory type.

## Interaction

- Cursor: the ribbon's surface displacement and tilt ease toward the pointer (damped, no snapping).
- Scroll: the ribbon slowly drifts and rotates as sections pass, camera pulls back slightly — same scroll-linked feel as now, but calmer.
- Reduced motion: morphing and drift freeze into a still pose; mobile gets fewer particles and lower pixel ratio.

## Subtlety controls

- Overall opacity of the 3D layer reduced, sitting under the existing radial veil gradient.
- Slight blur/darken behind content sections so glass panels read clearly on small screens.

## Technical notes

- Rewrite `src/components/portfolio/Scene.tsx` only — the monolith, rings and current sparkle setup are replaced. `SceneCanvas.tsx` (WebGL detection, lazy load, veil gradient) stays as-is aside from an opacity tweak.
- Ribbon built from a high-segment geometry with a vertex-displacement shader (simplex-style noise driven by time + pointer), gold metallic/physical material with an emerald rim light. No new dependencies — `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing` are already installed.
- No changes to content, editing, database, or any section component.
- Verified with a Playwright screenshot at mobile and desktop widths before finishing.
