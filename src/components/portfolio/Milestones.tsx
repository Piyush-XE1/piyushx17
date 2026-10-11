import { useRef } from "react";

import { portfolio } from "@/data/portfolio";
import { useReveals } from "@/lib/motion";
import { SectionHead } from "./SectionHead";

export function Milestones() {
  const sectionRef = useRef<HTMLElement>(null);
  const { log } = portfolio.about;

  useReveals(sectionRef);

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
              <span className="rv-inner">{log.title}</span>
            </h2>
          </div>

          <ol className="journey-list" data-rv="stagger">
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
