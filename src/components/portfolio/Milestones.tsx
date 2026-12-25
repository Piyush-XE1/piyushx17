import { portfolio } from "@/data/portfolio";
import { Doodle, Note, Title } from "./Ink";
import { Mountain, TornEdge, YearSketch } from "./Sketches";

/**
 * The journey, in a ruled notebook whose cover flips open: the year in the margin in pen,
 * one line per year. The latest year gets circled.
 */
export function Milestones() {
  const { log } = portfolio.about;
  const last = log.entries.length - 1;

  return (
    <section id="journey" aria-labelledby="journey-heading" className="section journey">
      <TornEdge variant={0} />
      <div className="wrap">
        <div className="section-head">
          <div>
            <Note>
              {log.note}
              <Doodle kind="arrow" className="note-arrow" />
            </Note>
            <Title id="journey-heading" text={log.title} />
          </div>
          <Mountain />
        </div>

        <div className="notebook" data-reveal>
          <span className="notebook-rings" aria-hidden="true" />
          <ol className="notebook-lines">
            {log.entries.map((entry, index) => (
              <li
                key={entry.year}
                className="entry"
                style={{ "--i": index } as React.CSSProperties}
              >
                <p className="entry-year">
                  {index === last ? (
                    <span className="circled">
                      {entry.year}
                      <Doodle kind="circle" />
                    </span>
                  ) : (
                    entry.year
                  )}
                </p>
                <div className="entry-body">
                  <h3 className="entry-title">{entry.title}</h3>
                  <p className="entry-detail">{entry.detail}</p>
                </div>
                <YearSketch year={entry.year} />
              </li>
            ))}
          </ol>
          <span className="notebook-cover" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
