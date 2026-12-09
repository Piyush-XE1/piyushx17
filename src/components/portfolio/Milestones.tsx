import { portfolio } from "@/data/portfolio";
import { Doodle, Note, Title } from "./Ink";

/**
 * The journey, written into a ruled notebook: the year in the margin in pen,
 * one line per year. The latest year gets circled.
 */
export function Milestones() {
  const { log } = portfolio.about;
  const last = log.entries.length - 1;

  return (
    <section id="journey" aria-labelledby="journey-heading" className="section journey">
      <div className="wrap">
        <Note>
          {log.note}
          <Doodle kind="arrow" className="note-arrow" />
        </Note>
        <Title id="journey-heading" text={log.title} />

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
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
