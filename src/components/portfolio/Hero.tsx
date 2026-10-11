import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { portfolio } from "@/data/portfolio";
import { DUR, bootGsap, onIntroDone, prefersReducedMotion, useMotionTier } from "@/lib/motion";
import { DotField } from "./DotField";

function LiveClock() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return <span className="tabular-nums">{time} IST</span>;
}

const Sep = () => <span aria-hidden="true" className="h-3 w-px shrink-0 bg-hair-strong" />;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRef = useRef<HTMLHeadingElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const tier = useMotionTier();

  useEffect(() => {
    const word = wordRef.current;
    const meta = metaRef.current;
    if (!word || !meta) return;

    const letters = word.querySelectorAll<HTMLElement>(".rv-inner");
    const extras = meta.querySelectorAll<HTMLElement>("[data-hero-fade]");

    if (tier === "reduced" || prefersReducedMotion() || !bootGsap()) {
      gsap.set([...letters, ...extras], { clearProps: "all", opacity: 1, yPercent: 0 });
      return;
    }

    let timeline: gsap.core.Timeline | null = null;
    const unsubscribe = onIntroDone(() => {
      timeline = gsap.timeline();
      timeline
        .fromTo(
          letters,
          { yPercent: 112 },
          { yPercent: 0, duration: 0.95, stagger: 0.05, ease: "px" },
        )
        .fromTo(
          extras,
          { opacity: 0 },
          { opacity: 1, duration: DUR.base, stagger: 0.08, ease: "px" },
          "-=0.8",
        );
    });

    return () => {
      unsubscribe();
      timeline?.kill();
    };
  }, [tier]);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col overflow-hidden pt-24"
    >
      <DotField className="absolute inset-0 h-full w-full" />

      <div className="frame relative z-10 flex flex-1 items-end pb-[4svh]">
        <h1 id="hero-title" ref={wordRef} className="wordmark" aria-label={portfolio.identity.name}>
          {portfolio.identity.wordmark.split("").map((letter, index) => (
            <span key={`${letter}-${index}`} className="mask" data-hero-letter aria-hidden="true">
              <span className="rv-inner">{letter}</span>
            </span>
          ))}
        </h1>
      </div>

      <div ref={metaRef} className="relative z-10 border-t border-hair">
        <div className="frame grid grid-cols-12 items-baseline gap-x-gutter gap-y-4 py-6 md:py-7">
          <p className="dsp-3 col-span-12 max-w-[36ch] text-paper lg:col-span-6" data-hero-fade>
            {portfolio.hero.line}
          </p>

          <ul className="col-span-12 flex flex-wrap items-center gap-x-5 gap-y-3 lg:col-span-6 lg:justify-end">
            {portfolio.hero.meta.map((item, index) => (
              <li key={item.label} className="flex items-center gap-5" data-hero-fade>
                {index > 0 ? <Sep /> : null}
                {index === 1 ? (
                  <span
                    aria-hidden="true"
                    className="size-[5px] shrink-0 rounded-full bg-signal"
                    title="Availability"
                  />
                ) : null}
                <span className="meta text-paper">
                  <span className="sr-only">{item.label}: </span>
                  {item.value}
                </span>
              </li>
            ))}
            <li className="flex items-center gap-5" data-hero-fade>
              <Sep />
              <span className="meta text-paper">
                <LiveClock />
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
