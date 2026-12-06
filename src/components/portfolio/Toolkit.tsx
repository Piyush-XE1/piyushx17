import { useRef } from "react";

import { portfolio } from "@/data/portfolio";
import { useReveals } from "@/lib/motion";
import { withAccent } from "@/lib/text";
import { ArrowIcon } from "./ArrowIcon";
import { SectionHead } from "./SectionHead";

export function Toolkit() {
  const sectionRef = useRef<HTMLElement>(null);
  useReveals(sectionRef);

  return (
    <section
      id="toolkit"
      ref={sectionRef}
      aria-labelledby="toolkit-heading"
      className="section-pad toolkit-section"
    >
      <div className="frame">
        <SectionHead
          label={portfolio.toolkit.label}
          note={portfolio.toolkit.note}
          className="section-head-space"
        />

        <div className="toolkit-heading-row">
          <h2 id="toolkit-heading" className="section-title max-w-[10ch]" data-rv="mask">
            <span className="rv-inner">{withAccent(portfolio.toolkit.heading)}</span>
          </h2>
          <p className="toolkit-index-note meta" data-rv="fade">
            No ratings.
            <br />
            No percentages.
            <br />
            Just the working set.
          </p>
        </div>

        <dl className="toolkit-list" data-rv="stagger">
          {portfolio.toolkit.rows.map((row, rowIndex) => (
            <div key={row.label} className="toolkit-row" data-rv-item>
              <span className="toolkit-row-number" aria-hidden="true">
                {String(rowIndex + 1).padStart(2, "0")}
              </span>
              <dt>{row.label}</dt>
              <dd>
                <ul>
                  {row.items.map((item) => (
                    <li key={item}>
                      <span className="tool-item">{item}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>

        <div className="toolkit-practice" data-rv="fade">
          <p className="toolkit-practice-label">Practice profiles</p>
          <ul>
            {portfolio.toolkit.practice.map((profile) => (
              <li key={profile.label}>
                <a href={profile.href} target="_blank" rel="noreferrer noopener">
                  {profile.label}
                  <ArrowIcon />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
