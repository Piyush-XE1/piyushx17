import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { portfolio } from "@/data/portfolio";
import {
  bootGsap,
  finishIntro,
  introHasPlayed,
  introIsDone,
  prefersReducedMotion,
  useMotionTier,
} from "@/lib/motion";

/**
 * A short, non-blocking page wipe. It never captures pointer input or locks
 * scrolling; the hero begins at the same time underneath it.
 */
export function Intro() {
  const tier = useMotionTier();
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (introHasPlayed() || introIsDone() || tier === "reduced" || prefersReducedMotion()) {
      finishIntro();
      setActive(false);
      return;
    }

    const root = rootRef.current;
    const letters = root?.querySelectorAll<HTMLElement>("[data-intro-letter] .rv-inner");
    if (!root || !letters?.length || !bootGsap()) {
      finishIntro();
      setActive(false);
      return;
    }

    const timeline = gsap.timeline({
      defaults: { ease: "px" },
      onComplete: () => setActive(false),
    });

    timeline
      .fromTo(
        letters,
        { yPercent: 112, y: 0 },
        { yPercent: 0, y: 0, duration: 0.42, stagger: 0.025 },
      )
      .add(() => finishIntro(), 0.12)
      .to(root, { yPercent: -100, duration: 0.72 }, 0.28);

    const failsafe = window.setTimeout(() => {
      finishIntro();
      setActive(false);
    }, 1600);

    return () => {
      window.clearTimeout(failsafe);
      timeline.kill();
    };
  }, [tier]);

  if (!active) return null;

  return (
    <div ref={rootRef} data-intro className="intro" aria-hidden="true">
      <div className="intro-topline">
        <span>{portfolio.identity.role}</span>
        <span>Loading portfolio / 2026</span>
      </div>
      <p className="intro-wordmark">
        {portfolio.identity.wordmark.split("").map((letter, index) => (
          <span key={`${letter}-${index}`} className="mask" data-intro-letter>
            <span className="rv-inner">{letter}</span>
          </span>
        ))}
      </p>
      <span className="intro-rule" />
    </div>
  );
}
