import { portfolio } from "@/data/portfolio";
import { Doodle, Note, Title } from "./Ink";
import { PencilCup, TornEdge } from "./Sketches";

/** Tilts for the paper tags, cycled so no two neighbours lean the same way. */
const TILTS = [-3, 2, -1, 3, -2, 1, -2.5];

/**
 * Each tool is a little paper tag. They're tossed onto the page when the row
 * scrolls in and straighten up under the cursor.
 */
export function Toolkit() {
  const { toolkit } = portfolio;

  return (
    <section id="toolkit" aria-labelledby="toolkit-heading" className="section toolkit">
      <TornEdge variant={1} />
      <div className="wrap">
        <div className="section-head">
          <div>
            <Note>
              {toolkit.note}
              <Doodle kind="arrow" className="note-arrow" />
            </Note>
            <Title id="toolkit-heading" text={toolkit.heading} />
          </div>
          <PencilCup />
        </div>

        <div className="shelf">
          {toolkit.rows.map((row, rowIndex) => (
            <div key={row.label} className="shelf-row" data-reveal>
              <h3 className="shelf-label">{row.label}</h3>
              <ul className="tags">
                {row.items.map((item, index) => (
                  <li
                    key={item}
                    className={(index + rowIndex) % 4 === 0 ? "tag is-marked" : "tag"}
                    style={
                      {
                        "--i": index,
                        "--r": `${TILTS[(index + rowIndex * 2) % TILTS.length]}deg`,
                      } as React.CSSProperties
                    }
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="practice" data-reveal>
          <span className="practice-label">where I practise</span>
          {toolkit.practice.map((profile) => (
            <a
              key={profile.label}
              href={profile.href}
              target="_blank"
              rel="noreferrer noopener"
              className="pen-link"
            >
              {profile.label} ↗
            </a>
          ))}
        </p>
      </div>
    </section>
  );
}
