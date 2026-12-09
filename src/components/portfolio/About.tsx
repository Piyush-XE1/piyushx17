import { portfolio } from "@/data/portfolio";
import { withAccent } from "@/lib/text";
import { Doodle, Note, Title } from "./Ink";

/** Grades get circled in pen, the way a teacher would. */
const CIRCLED = /^Class/;

export function About() {
  const { about, identity } = portfolio;

  return (
    <section id="about" aria-labelledby="about-heading" className="section about">
      <div className="wrap">
        <Note>
          {about.note}
          <Doodle kind="arrow" className="note-arrow" />
        </Note>
        <Title id="about-heading" text={about.heading} />

        <div className="about-grid">
          <p className="about-lede" data-reveal>
            {withAccent(about.lede)}
          </p>

          <figure className="card" data-reveal>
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
    </section>
  );
}
