import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";

import { portfolio } from "@/data/portfolio";
import { bootGsap, prefersReducedMotion, useReveals } from "@/lib/motion";
import { SectionHead } from "./SectionHead";
import { PlaceholderNote } from "./PlaceholderNote";

/* ---------------------------------------------------------------------------
 *  ABOUT — one oversized paragraph whose words lift from 20% to full opacity
 *  as you scroll, then the Log: a mono timeline whose rule draws itself.
 * -------------------------------------------------------------------------*/

function useWordScrub(paragraphRef: React.RefObject<HTMLParagraphElement | null>) {
  useEffect(() => {
    const paragraph = paragraphRef.current;
    if (!paragraph) return;
    if (!bootGsap() || prefersReducedMotion()) return;

    const words = paragraph.querySelectorAll<HTMLElement>(".about-word");
    if (!words.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.2 },
        {
          opacity: 1,
          duration: 0.5,
          ease: "none",
          stagger: 0.22,
          scrollTrigger: {
            trigger: paragraph,
            start: "top 78%",
            end: "bottom 62%",
            scrub: 0.4,
          },
        },
      );
    }, paragraph);

    return () => ctx.revert();
  }, [paragraphRef]);
}

function useLogLine(logRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const log = logRef.current;
    if (!log) return;
    if (!bootGsap() || prefersReducedMotion()) return;

    const line = log.querySelector<HTMLElement>(".log-line");
    if (!line) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: log,
            start: "top 80%",
            end: "bottom 75%",
            scrub: true,
          },
        },
      );
    }, log);

    return () => ctx.revert();
  }, [logRef]);
}

/** Words wrapped in *asterisks* render in Instrument Serif italic. */
function useWords(text: string) {
  return useMemo(
    () =>
      text.split(" ").map((token, index) => {
        const emphasis = token.startsWith("*") && token.endsWith("*") && token.length > 2;
        return {
          key: `${index}-${token}`,
          text: emphasis ? token.slice(1, -1) : token,
          emphasis,
        };
      }),
    [text],
  );
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  useReveals(sectionRef);
  useWordScrub(paragraphRef);
  useLogLine(logRef);

  const words = useWords(portfolio.about.paragraph);
  const { log } = portfolio.about;

  return (
    <section id="about" ref={sectionRef} aria-labelledby="about-heading" className="py-rhythm">
      <div className="frame">
        <SectionHead
          label={portfolio.about.label}
          note={portfolio.about.note}
          className="mb-16 md:mb-24"
        />
        <h2 id="about-heading" className="sr-only">
          About
        </h2>

        <p
          ref={paragraphRef}
          className="dsp dsp-4 max-w-[21ch] text-paper sm:max-w-[30ch] lg:max-w-[38ch]"
        >
          {words.map((word) => (
            <span key={word.key} className={word.emphasis ? "about-word serif" : "about-word"}>
              {word.text}{" "}
            </span>
          ))}
        </p>

        <div ref={logRef} className="mt-24 grid grid-cols-12 gap-x-gutter gap-y-8 md:mt-32">
          <p className="meta col-span-12 md:col-span-3">{log.title}</p>

          <div className="relative col-span-12 md:col-span-9 md:pl-10">
            <span
              aria-hidden="true"
              className="log-line absolute top-0 left-0 h-full w-px origin-top bg-hair-strong"
            />
            <ol className="flex flex-col">
              {log.entries.map((entry, index) => (
                <li
                  key={`${entry.year}-${index}`}
                  className="grid grid-cols-12 gap-x-gutter gap-y-2 border-b border-hair py-7 first:pt-0 last:border-b-0"
                >
                  <span className="meta col-span-12 md:col-span-3">{entry.year}</span>
                  <div className="col-span-12 md:col-span-9">
                    <p className="dsp dsp-3 text-paper">{entry.title}</p>
                    <p className="body-copy mt-3 max-w-[52ch]">{entry.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <PlaceholderNote>
          Log entries are placeholders — put your real milestones here.
        </PlaceholderNote>
      </div>
    </section>
  );
}
