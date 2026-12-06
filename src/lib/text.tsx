import type { ReactNode } from "react";

/**
 * Editorial accent: text wrapped in *asterisks* renders as an italic serif
 * <em>. Keeps headline emphasis in the content file instead of in components.
 */
export function withAccent(text: string): ReactNode[] {
  return text
    .split(/(\*[^*]+?\*)/g)
    .filter(Boolean)
    .map((part, index) =>
      part.startsWith("*") && part.endsWith("*") ? (
        <em key={`${index}-${part}`} className="accent">
          {part.slice(1, -1)}
        </em>
      ) : (
        <span key={`${index}-${part}`}>{part}</span>
      ),
    );
}

export type KineticWord = { key: string; text: string; emphasis: boolean };

/**
 * Splits headline copy into per-word units for kinetic type, honouring the
 * same *asterisk* emphasis as withAccent(). Done at render time rather than
 * with GSAP SplitText so the markup is identical on the server and the first
 * client render — SplitText would rewrite the DOM after hydration and cause a
 * mismatch.
 */
export function kineticWords(text: string): KineticWord[] {
  return text
    .split(/(\*[^*]+?\*)/g)
    .filter(Boolean)
    .flatMap((segment, segmentIndex) => {
      const emphasis = segment.startsWith("*") && segment.endsWith("*");
      const clean = emphasis ? segment.slice(1, -1) : segment;
      return clean
        .split(/\s+/)
        .filter(Boolean)
        .map((word, wordIndex) => ({
          key: `${segmentIndex}-${wordIndex}-${word}`,
          text: word,
          emphasis,
        }));
    });
}
