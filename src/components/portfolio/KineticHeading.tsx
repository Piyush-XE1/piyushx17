import { useEffect, useRef, type ElementType } from "react";
import gsap from "gsap";

import { DUR, bootGsap, prefersReducedMotion, useMotionTier } from "@/lib/motion";
import { kineticWords } from "@/lib/text";

/**
 * Kinetic display heading.
 *
 * Each word rises out of its own clipping mask, slightly rotated, then drifts
 * up-track against the scroll so the line appears to counter the page. Word
 * boxes are clipped with `overflow: hidden`, so ascenders and descenders have
 * to be given room by the padding/margin pair — the negative margin cancels the
 * padding again so the layout does not move.
 *
 * Falls back to fully visible static text for reduced motion, and for the
 * no-JS case via the same `.js` gate the rest of the reveal system uses.
 */
export function KineticHeading({
  text,
  id,
  as: Tag = "h2",
  className = "",
}: {
  text: string;
  id?: string;
  as?: ElementType;
  className?: string;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const tier = useMotionTier();
  const words = kineticWords(text);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (tier === "reduced" || prefersReducedMotion() || !bootGsap()) {
      // Explicit zeros, not clearProps: an inline transform outranks the
      // `.js` initial state in the stylesheet, so the words can never be left
      // hidden if the scroll animation never gets a chance to run.
      gsap.set(root.querySelectorAll(".k-word-inner"), {
        yPercent: 0,
        y: 0,
        rotate: 0,
        opacity: 1,
      });
      return;
    }

    const inner = root.querySelectorAll<HTMLElement>(".k-word-inner");
    const lines = root.querySelectorAll<HTMLElement>(".k-word");

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root, start: "top 88%", once: true },
      });
      tl.fromTo(
        inner,
        // `y: 0` matters: GSAP reads the stylesheet's translateY(118%) start state
        // as a pixel `y`, and only resetting yPercent would leave that offset in
        // place, parking every word below its mask for good.
        { yPercent: 118, y: 0, rotate: 5 },
        {
          yPercent: 0,
          y: 0,
          rotate: 0,
          duration: DUR.slow,
          stagger: 0.055,
          ease: "px",
        },
      );

      // Counter-drift: words rise a little faster than the page while in view.
      gsap.to(lines, {
        y: (index) => (index % 2 ? -7 : -14),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [tier, text]);

  return (
    <Tag id={id} ref={rootRef} className={`k-title ${className}`.trim()}>
      {words.map((word) => (
        <span key={word.key} className="k-word-group">
          <span className={word.emphasis ? "k-word k-word-emphasis" : "k-word"}>
            <span className="k-word-inner">{word.text}</span>
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
}
