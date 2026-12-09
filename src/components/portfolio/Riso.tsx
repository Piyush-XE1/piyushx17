import { Fragment, useEffect, useRef, type ElementType, type ReactNode } from "react";
import gsap from "gsap";

import { bootGsap, prefersReducedMotion, useMotionTier } from "@/lib/motion";
import { kineticWords } from "@/lib/text";

/**
 * Two-ink risograph text. The words are printed in pink, and a second blue
 * plate is laid over them by CSS (::after, from data-ink) and multiplied: where
 * the inks overlap they make a deep violet, and at the edges each colour peeks
 * out. The offset between plates (--mis) grows with scroll speed, so the page
 * misregisters when you move fast and snaps back into register when you stop.
 *
 * The second plate is generated content, so the text exists once in the DOM:
 * screen readers and search engines read it once.
 */
export function Riso({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`riso ${className}`.trim()} data-ink={text}>
      {text}
    </span>
  );
}

/**
 * Text split into per-letter spans (.kl) so variable-font axes can be driven
 * letter by letter; each letter is its own two-plate print. Decorative: the
 * caller supplies the accessible text (e.g. an sr-only copy).
 */
export function Letters({ text, className = "" }: { text: string; className?: string }) {
  let index = 0;
  const words = text.split(" ");
  return (
    <span className={`letters ${className}`.trim()} aria-hidden="true">
      {words.map((word, wordIndex) => (
        // Letters are inline-blocks, so each word is kept whole or a line
        // could break between any two of them ("SOMETHING US / EFUL"). The
        // space sits outside the word so lines can still wrap between words.
        <Fragment key={wordIndex}>
          <span className="kw">
            {Array.from(word).map((char) => {
              const i = index++;
              return (
                <span
                  key={i}
                  className="kl riso"
                  data-ink={char}
                  style={{ "--i": i } as React.CSSProperties}
                >
                  {char}
                </span>
              );
            })}
          </span>
          {wordIndex < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

/** A handwritten margin label, like a note pencilled onto the proof. */
export function HandTag({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`hand-tag ${className}`.trim()}>{children}</p>;
}

/**
 * Section headline that lands like a rubber stamp: each word drops in large
 * and tilted, hits the page, and settles, slightly out of register. Words in
 * *asterisks* become the italic, stretched emphasis.
 */
export function StampHeading({
  text,
  id,
  as: Tag = "h2",
  className = "",
}: {
  text: string;
  id?: string;
  as?: ElementType;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const tier = useMotionTier();
  const words = kineticWords(text);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const targets = root.querySelectorAll<HTMLElement>(".sw");
    if (tier === "reduced" || prefersReducedMotion() || !bootGsap()) {
      gsap.set(targets, { clearProps: "all" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        {
          opacity: 0,
          scale: 1.7,
          rotate: (index) => (index % 2 ? 9 : -7),
          y: -30,
          "--w": 50,
        },
        {
          opacity: 1,
          scale: 1,
          rotate: (index) => (index % 3 === 1 ? -1.5 : index % 3 === 2 ? 1 : 0),
          y: 0,
          "--w": 100,
          duration: 0.7,
          ease: "back.out(1.6)",
          stagger: 0.09,
          scrollTrigger: { trigger: root, start: "top 82%", once: true },
        },
      );
    }, root);

    return () => ctx.revert();
  }, [tier, text]);

  return (
    <Tag id={id} ref={ref} className={`stamp ${className}`.trim()}>
      {words.map((word) => (
        <span key={word.key} className="sw-wrap">
          <span className={word.emphasis ? "sw is-em" : "sw"}>
            <Riso text={word.text} />
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
}
