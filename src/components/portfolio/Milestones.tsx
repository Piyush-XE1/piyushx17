import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { portfolio } from "@/data/portfolio";
import { bootGsap, prefersReducedMotion, useReveals } from "@/lib/motion";
import { withAccent } from "@/lib/text";
import { SectionHead } from "./SectionHead";

export function Milestones() {
  const sectionRef = useRef<HTMLElement>(null);
  const { log } = portfolio.about;

  const listRef = useRef<HTMLOListElement>(null);

  useReveals(sectionRef);

  // The timeline line draws itself with the scroll, and the entry nearest the
  // reading line is marked as current.
  useEffect(() => {
    const list = listRef.current;
    if (!list || !bootGsap() || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        list,
        { "--draw": 0 },
        {
          "--draw": 1,
          ease: "none",
          scrollTrigger: { trigger: list, start: "top 72%", end: "bottom 62%", scrub: 0.6 },
        },
      );

      list.querySelectorAll<HTMLElement>(".journey-entry").forEach((entry) => {
        ScrollTrigger.create({
          trigger: entry,
          start: "top 58%",
          end: "bottom 42%",
          toggleClass: { targets: entry, className: "is-current" },
        });
      });
    }, list);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      aria-labelledby="journey-heading"
      className="section-pad journey-section"
    >
      <div className="frame">
        <SectionHead label={log.label} note={log.note} className="section-head-space" />

        <div className="journey-layout">
          <div className="journey-intro">
            <p className="section-kicker">Developer journey</p>
            <h2 id="journey-heading" className="section-title max-w-[10ch]" data-rv="mask">
              <span className="rv-inner">{withAccent(log.title)}</span>
            </h2>
          </div>

          <ol ref={listRef} className="journey-list" data-rv="stagger">
            {log.entries.map((entry, index) => (
              <li key={`${entry.year}-${entry.title}`} className="journey-entry" data-rv-item>
                <span className="journey-marker" aria-hidden="true" />
                <div className="journey-entry-meta">
                  <span className="journey-number">{String(index + 1).padStart(2, "0")}</span>
                  <time className="journey-year">{entry.year}</time>
                </div>
                <div>
                  <h3 className="journey-title">{entry.title}</h3>
                  <p className="body-copy mt-3 max-w-[46ch]">{entry.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
