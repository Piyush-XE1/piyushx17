import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";

import { portfolio } from "@/data/portfolio";
import { bootGsap, prefersReducedMotion, useMotionTier, useTilt } from "@/lib/motion";
import { withAccent } from "@/lib/text";
import { HandTag, StampHeading } from "./Riso";

/** Split copy into words, keeping *asterisk* phrases flagged as highlights. */
function useWords(text: string) {
  return useMemo(
    () =>
      text
        .split(/(\*[^*]+\*)/g)
        .filter(Boolean)
        .flatMap((segment, segmentIndex) => {
          const marked = segment.startsWith("*") && segment.endsWith("*");
          const clean = marked ? segment.slice(1, -1) : segment;
          return clean
            .split(" ")
            .filter(Boolean)
            .map((word, wordIndex) => ({
              key: `${segmentIndex}-${wordIndex}`,
              text: word,
              marked,
            }));
        }),
    [text],
  );
}

export function About() {
  const { about } = portfolio;
  const ledeRef = useRef<HTMLParagraphElement>(null);
  const tier = useMotionTier();
  const cardRef = useTilt<HTMLElement>(tier === "full", 6);
  const words = useWords(about.paragraphs.intro);

  // The lede inks itself in, word by word, as it scrolls through the page.
  useEffect(() => {
    const lede = ledeRef.current;
    if (!lede || tier === "reduced" || prefersReducedMotion() || !bootGsap()) return;
    const spans = lede.querySelectorAll<HTMLElement>(".lw");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        spans,
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: lede, start: "top 80%", end: "bottom 45%", scrub: 0.4 },
        },
      );
      lede.querySelectorAll<HTMLElement>(".lw.is-marked").forEach((word) => {
        gsap.fromTo(
          word,
          { "--mark": 0 },
          {
            "--mark": 1,
            ease: "none",
            scrollTrigger: { trigger: word, start: "top 72%", end: "top 52%", scrub: 0.3 },
          },
        );
      });
    }, lede);
    return () => ctx.revert();
  }, [tier]);

  return (
    <section id="about" aria-labelledby="about-heading" className="about">
      <div className="wrap">
        <HandTag>{about.note}</HandTag>
        <StampHeading id="about-heading" text={about.heading} className="section-title" />

        <p ref={ledeRef} className="about-lede">
          {words.map((word) => (
            <span key={word.key} className={word.marked ? "lw is-marked" : "lw"}>
              {word.text}{" "}
            </span>
          ))}
        </p>

        <div className="about-grid">
          <div className="about-cols">
            <p data-reveal className="about-copy">
              {withAccent(about.paragraphs.work)}
            </p>
            <p data-reveal className="about-copy">
              {withAccent(about.paragraphs.aim)}
            </p>
          </div>

          <figure ref={cardRef} className="index-card" data-reveal>
            <figcaption className="index-card-head">
              <span>{portfolio.identity.name}</span>
              <span className="index-card-stamp" aria-hidden="true">
                {portfolio.identity.monogram}
              </span>
            </figcaption>
            <dl className="index-card-rows">
              {about.facts.map((fact) => (
                <div key={fact.label} className="index-card-row">
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </figure>
        </div>
      </div>
    </section>
  );
}
