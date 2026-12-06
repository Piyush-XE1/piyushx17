import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";

import { portfolio } from "@/data/portfolio";
import { bootGsap, prefersReducedMotion, useReveals } from "@/lib/motion";
import { KineticHeading } from "./KineticHeading";
import { DotField } from "./DotField";
import { SectionHead } from "./SectionHead";

function useWordScrub(paragraphRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const paragraph = paragraphRef.current;
    if (!paragraph || !bootGsap() || prefersReducedMotion()) return;

    const words = paragraph.querySelectorAll<HTMLElement>(".about-word");
    if (!words.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.72 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.18,
          scrollTrigger: {
            trigger: paragraph,
            start: "top 82%",
            end: "bottom 62%",
            scrub: 0.35,
          },
        },
      );
    }, paragraph);

    return () => ctx.revert();
  }, [paragraphRef]);
}

/** Text between asterisks becomes a highlighted editorial phrase. */
function useWords(text: string) {
  return useMemo(
    () =>
      text
        .split(/(\*[^*]+\*)/g)
        .filter(Boolean)
        .flatMap((segment, segmentIndex) => {
          const emphasis = segment.startsWith("*") && segment.endsWith("*");
          const clean = emphasis ? segment.slice(1, -1) : segment;
          return clean.split(" ").map((word, wordIndex) => ({
            key: `${segmentIndex}-${wordIndex}-${word}`,
            text: word,
            emphasis,
          }));
        }),
    [text],
  );
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useReveals(sectionRef);
  useWordScrub(copyRef);

  const { intro, work, aim } = portfolio.about.paragraphs;
  const introWords = useWords(intro);
  const workWords = useWords(work);
  const aimWords = useWords(aim);

  return (
    <section id="about" ref={sectionRef} aria-labelledby="about-heading" className="section-pad">
      <DotField className="about-dotfield" />
      <div className="frame">
        <SectionHead
          label={portfolio.about.label}
          note={portfolio.about.note}
          className="section-head-space"
        />

        <div className="about-layout">
          <aside className="about-aside" aria-hidden="true" data-rv="fade">
            <span className="about-index">01</span>
            <span className="about-axis">Curiosity / craft / code</span>
          </aside>

          <div className="about-content">
            <p className="section-kicker" data-rv="fade">
              A little context
            </p>
            <KineticHeading
              id="about-heading"
              text={portfolio.about.heading}
              className="section-title about-heading"
            />

            <div ref={copyRef} className="about-paragraphs">
              <p className="about-copy">
                {introWords.map((word, index) => (
                  <span
                    key={word.key}
                    className={word.emphasis ? "about-word is-emphasis" : "about-word"}
                  >
                    {word.text}
                    {index < introWords.length - 1 ? " " : ""}
                  </span>
                ))}
              </p>
              <p className="about-copy about-copy-secondary">
                {workWords.map((word, index) => (
                  <span
                    key={word.key}
                    className={word.emphasis ? "about-word is-emphasis" : "about-word"}
                  >
                    {word.text}
                    {index < workWords.length - 1 ? " " : ""}
                  </span>
                ))}
              </p>
              <p className="about-copy about-copy-secondary">
                {aimWords.map((word, index) => (
                  <span
                    key={word.key}
                    className={word.emphasis ? "about-word is-emphasis" : "about-word"}
                  >
                    {word.text}
                    {index < aimWords.length - 1 ? " " : ""}
                  </span>
                ))}
              </p>
            </div>

            <dl className="about-facts" data-rv="stagger">
              {portfolio.about.facts.map((fact) => (
                <div key={fact.label} data-rv-item>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
