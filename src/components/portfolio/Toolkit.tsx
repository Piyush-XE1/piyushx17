import { useRef } from "react";

import { portfolio } from "@/data/portfolio";
import { useReveals } from "@/lib/motion";
import { SectionHead } from "./SectionHead";

/* ---------------------------------------------------------------------------
 *  TOOLKIT — a typographic table. Hairline rows, no icons, no badges.
 *  Items nudge right and turn accent on hover.
 * -------------------------------------------------------------------------*/

export function Toolkit() {
  const sectionRef = useRef<HTMLElement>(null);
  useReveals(sectionRef);

  return (
    <section id="toolkit" ref={sectionRef} aria-labelledby="toolkit-heading" className="py-rhythm">
      <div className="frame">
        <SectionHead
          label={portfolio.toolkit.label}
          note={portfolio.toolkit.note}
          className="mb-14 md:mb-20"
        />
        <h2 id="toolkit-heading" className="sr-only">
          Toolkit
        </h2>

        <dl className="flex flex-col">
          {portfolio.toolkit.rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-12 gap-x-gutter gap-y-5 border-t border-hair py-8 first:border-t-0 md:py-10"
            >
              <dt className="meta col-span-12 md:col-span-3">{row.label}</dt>
              <dd className="col-span-12 md:col-span-9">
                <ul className="flex flex-wrap gap-x-8 gap-y-3 md:gap-x-12">
                  {row.items.map((item) => (
                    <li key={item}>
                      <span className="tool-item dsp-tool text-paper">{item}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>

        <div className="rule" />
      </div>
    </section>
  );
}
