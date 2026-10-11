import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { portfolio } from "@/data/portfolio";
import {
  DUR,
  bootGsap,
  introHasPlayed,
  finishIntro,
  introIsDone,
  lockScroll,
  markIntroPlayed,
  prefersReducedMotion,
  useMotionTier,
} from "@/lib/motion";

/* ---------------------------------------------------------------------------
 *  INTRO — under 1.2s, once per session, skippable.
 *  Name letters rise from masks while a mono counter runs 000 → 100, then the
 *  overlay wipes up and hands off to the hero. Any click, tap or key skips it.
 * -------------------------------------------------------------------------*/

export function Intro() {
  const tier = useMotionTier();
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (introHasPlayed() || introIsDone() || tier === "reduced" || prefersReducedMotion()) {
      finishIntro();
      setActive(false);
      return;
    }

    const root = rootRef.current;
    const counter = counterRef.current;
    const overlay = root?.querySelector<HTMLElement>("[data-intro-panel]");
    const letters = root?.querySelectorAll<HTMLElement>("[data-intro-letter] .rv-inner");
    if (!root || !counter || !overlay || !letters?.length || !bootGsap()) {
      finishIntro();
      setActive(false);
      return;
    }

    const value = { v: 0 };
    const timeline = gsap.timeline({
      defaults: { ease: "px" },
      onComplete: () => setActive(false),
    });

    timeline
      .fromTo(letters, { yPercent: 115 }, { yPercent: 0, duration: 0.5, stagger: 0.035 })
      .to(
        value,
        {
          v: 100,
          duration: 0.62,
          ease: "none",
          onUpdate: () => {
            counter.textContent = String(Math.round(value.v)).padStart(3, "0");
          },
        },
        0,
      )
      .add(() => finishIntro(), 0.56)
      .to(overlay, { yPercent: -100, duration: 0.5, ease: "px" }, 0.58)
      .set(overlay, { display: "none" });

    timelineRef.current = timeline;

    const skip = () => {
      timelineRef.current?.progress(1);
      finishIntro();
      setActive(false);
    };

    // hard failsafe: the hero must never wait on a stalled timeline
    const failsafe = window.setTimeout(skip, 2400);

    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("keydown", skip, { once: true });

    return () => {
      window.clearTimeout(failsafe);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
      timeline.kill();
    };
  }, [tier]);

  const skipNow = () => {
    timelineRef.current?.progress(1);
    markIntroPlayed();
    finishIntro();
    setActive(false);
  };

  if (!active) return null;

  return (
    <div ref={rootRef} data-intro className="fixed inset-0 z-100">
      <div
        data-intro-panel
        className="absolute inset-0 flex flex-col justify-between bg-ink pt-24 pb-8"
      >
        <div className="frame flex items-center justify-between">
          <span className="meta text-muted">{portfolio.identity.role}</span>
          <button
            type="button"
            onClick={skipNow}
            className="meta text-muted transition-colors duration-500 hover:text-signal"
          >
            Skip
          </button>
        </div>

        <h2 className="frame dsp" aria-hidden="true">
          <span className="flex justify-between text-[clamp(2.4rem,13vw,11rem)] leading-[0.8] font-bold tracking-[-0.04em]">
            {portfolio.identity.wordmark.split("").map((letter, index) => (
              <span key={`${letter}-${index}`} className="mask" data-intro-letter>
                <span className="rv-inner">{letter}</span>
              </span>
            ))}
          </span>
        </h2>

        <div className="frame flex items-end justify-between">
          <span className="meta text-muted">{portfolio.identity.name}</span>
          <span ref={counterRef} className="meta-12 text-paper tabular-nums">
            000
          </span>
        </div>
      </div>
    </div>
  );
}
