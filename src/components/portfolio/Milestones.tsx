import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { portfolio } from "@/data/portfolio";
import { bootGsap, prefersReducedMotion, useMotionTier } from "@/lib/motion";
import { HandTag, StampHeading } from "./Riso";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/** Four rolling digit wheels, like a mechanical date stamp. */
function Odometer({ value }: { value: string }) {
  return (
    <span className="odo" aria-hidden="true">
      {Array.from(value).map((digit, index) => (
        <span key={index} className="odo-wheel">
          <span className="odo-strip" style={{ "--d": Number(digit) } as React.CSSProperties}>
            {DIGITS.map((d) => (
              <span key={d} className="odo-digit">
                {d}
              </span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

export function Milestones() {
  const { log } = portfolio.about;
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const tier = useMotionTier();

  // Whichever entry crosses the middle of the screen sets the stamp's date.
  useEffect(() => {
    const items = listRef.current?.querySelectorAll<HTMLElement>("[data-entry]");
    if (!items?.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.entry));
        });
      },
      { rootMargin: "-48% 0px -48% 0px", threshold: 0 },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  // The thread down the side draws itself as you read.
  useEffect(() => {
    const list = listRef.current?.parentElement;
    if (!list || tier === "reduced" || prefersReducedMotion() || !bootGsap()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".journey-thread-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: list, start: "top 60%", end: "bottom 60%", scrub: 0.3 },
        },
      );
    }, list);
    return () => ctx.revert();
  }, [tier]);

  return (
    <section id="journey" aria-labelledby="journey-heading" className="journey">
      <div className="wrap">
        <HandTag className="on-dark">{log.note}</HandTag>
        <StampHeading id="journey-heading" text={log.title} className="section-title" />

        <div className="journey-grid">
          <div className="journey-stamp">
            <Odometer value={log.entries[active]?.year ?? log.entries[0].year} />
            <p className="journey-stamp-title" aria-hidden="true">
              {log.entries[active]?.title}
            </p>
          </div>

          <div className="journey-track">
            <span className="journey-thread" aria-hidden="true">
              <span className="journey-thread-fill" />
            </span>
            <ol ref={listRef} className="journey-list">
              {log.entries.map((entry, index) => (
                <li
                  key={entry.year}
                  data-entry={index}
                  className={index === active ? "journey-entry is-active" : "journey-entry"}
                >
                  <p className="journey-year">{entry.year}</p>
                  <h3 className="journey-title">{entry.title}</h3>
                  <p className="journey-detail">{entry.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
