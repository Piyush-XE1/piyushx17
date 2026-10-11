import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";

import { portfolio } from "@/data/portfolio";
import { bootGsap, prefersReducedMotion, useReveals } from "@/lib/motion";
import { withAccent } from "@/lib/text";
import { SectionHead } from "./SectionHead";

function useWordScrub(paragraphRef: React.RefObject<HTMLParagraphElement | null>) {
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
  const paragraphRef = useRef<HTMLParagraphElement>(null);

  useReveals(sectionRef);
  useWordScrub(paragraphRef);

  const words = useWords(portfolio.about.paragraph);

  return (
    <section id="about" ref={sectionRef} aria-labelledby="about-heading" className="section-pad">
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
            <h2 id="about-heading" className="section-title about-heading" data-rv="mask">
              <span className="rv-inner">{withAccent(portfolio.about.heading)}</span>
            </h2>

            <p ref={paragraphRef} className="about-copy">
              {words.map((word) => (
                <span
                  key={word.key}
                  className={word.emphasis ? "about-word is-emphasis" : "about-word"}
                >
                  {word.text}{" "}
                </span>
              ))}
            </p>

            <dl className="about-facts" data-rv="stagger">
              <div data-rv-item>
                <dt>Started coding</dt>
                <dd>2025</dd>
              </div>
              <div data-rv-item>
                <dt>Graduating</dt>
                <dd>2029</dd>
              </div>
              <div data-rv-item>
                <dt>Working loop</dt>
                <dd>Prompt · Pair · Review · Ship</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
