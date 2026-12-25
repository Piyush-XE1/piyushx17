import { portfolio } from "@/data/portfolio";
import { withAccent } from "@/lib/text";
import { Doodle, Note, Title } from "./Ink";

/** Grades get circled in pen, the way a teacher would. */
const CIRCLED = /^Class/;

/** The facts are on an ID badge that swings in on its lanyard. */
export function About() {
  const { about, identity } = portfolio;

  return (
    <section id="about" aria-labelledby="about-heading" className="section about">
      <div className="wrap">
        <div className="about-grid">
          <div>
            <Note>
              {about.note}
              <Doodle kind="arrow" className="note-arrow" />
            </Note>
            <Title id="about-heading" text={about.heading} />
            <p className="about-lede" data-reveal>
              {withAccent(about.lede)}
            </p>
          </div>

          <div className="badge" data-reveal>
            <span className="badge-strap" aria-hidden="true" />
            <figure className="card" data-tilt>
              <span className="tape" aria-hidden="true" />
              <figcaption className="card-head">
                <span>{identity.name}</span>
                <span className="card-stamp" aria-hidden="true">
                  {identity.monogram}
                </span>
              </figcaption>
              <dl className="card-rows">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="card-row">
                    <dt>{fact.label}</dt>
                    <dd>
                      {CIRCLED.test(fact.label) ? (
                        <span className="circled">
                          {fact.value}
                          <Doodle kind="circle" />
                        </span>
                      ) : (
                        fact.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
