import type { ReactNode } from "react";

import { inWords } from "@/lib/text";

/* ============================================================================
 *  PEN & PAPER PRIMITIVES
 *  Hand-drawn marks in blue ballpoint. Every path has pathLength="1", so the
 *  stylesheet can draw any of them with one dash-offset transition when its
 *  parent gets .is-in, without knowing how long the stroke really is.
 * ==========================================================================*/

const PATHS = {
  /** a quick loop around a word, overshooting where it closes */
  circle: {
    box: "0 0 220 90",
    d: ["M176 14C132 2 48 4 18 30C-6 52 34 84 112 84C184 84 214 58 204 34C196 16 158 6 104 10"],
  },
  underline: {
    box: "0 0 220 18",
    d: ["M4 13C46 5 84 5 118 10S184 15 216 6"],
  },
  arrow: {
    box: "0 0 120 80",
    d: ["M10 70C24 38 58 18 104 18", "M88 6L106 18L90 32"],
  },
  arrowDown: {
    box: "0 0 60 90",
    d: ["M30 4C18 30 40 52 30 84", "M16 70L30 86L44 70"],
  },
  star: {
    box: "0 0 40 40",
    d: ["M20 3V37", "M4 20H36", "M8 8L32 32", "M32 8L8 32"],
  },
  tick: {
    box: "0 0 60 50",
    d: ["M5 28L22 44L55 5"],
  },
} as const;

export type DoodleKind = keyof typeof PATHS;

export function Doodle({ kind, className = "" }: { kind: DoodleKind; className?: string }) {
  const { box, d } = PATHS[kind];
  return (
    <svg
      viewBox={box}
      className={`doodle doodle-${kind} ${className}`}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="none"
    >
      {d.map((path, index) => (
        <path key={index} d={path} pathLength={1} style={{ "--n": index } as React.CSSProperties} />
      ))}
    </svg>
  );
}

/** A pencilled margin note. */
export function Note({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`note ${className}`} data-reveal>
      {children}
    </p>
  );
}

/**
 * A printed section heading with one word written in by hand: the *asterisk*
 * phrase in the copy is set in ballpoint, "written" in after the rest of the
 * words have landed, and underlined.
 */
export function Title({
  text,
  id,
  className = "",
}: {
  text: string;
  id: string;
  className?: string;
}) {
  return (
    <h2 id={id} className={`title ${className}`} data-reveal>
      {inWords(text, <Doodle kind="underline" className="pen-underline" />)}
    </h2>
  );
}
