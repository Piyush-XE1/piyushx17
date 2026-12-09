import { portfolio } from "@/data/portfolio";
import { HandTag, StampHeading } from "./Riso";

/**
 * Each row is set as one line of variable-width type. Hovering a word swells it
 * to the font's widest, heaviest cut while its neighbours squeeze to make room,
 * like setting a line of wood type by hand. Pure CSS: font-variation-settings
 * animates, so no script runs here at all.
 */
export function Toolkit() {
  const { toolkit } = portfolio;

  return (
    <section id="toolkit" aria-labelledby="toolkit-heading" className="toolkit">
      <div className="wrap">
        <HandTag>{toolkit.note}</HandTag>
        <StampHeading id="toolkit-heading" text={toolkit.heading} className="section-title" />

        <div className="tk-rows">
          {toolkit.rows.map((row, rowIndex) => (
            <div key={row.label} className="tk-row" data-reveal>
              <h3 className="tk-label">{row.label}</h3>
              <ul className="tk-words">
                {row.items.map((item, index) => (
                  <li
                    key={item}
                    className={`tk-word tone-${(index + rowIndex) % 3}`}
                    style={{ "--i": index } as React.CSSProperties}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <ul className="tk-practice" data-reveal>
          {toolkit.practice.map((profile) => (
            <li key={profile.label}>
              <a href={profile.href} target="_blank" rel="noreferrer noopener" className="squiggle">
                {profile.label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
