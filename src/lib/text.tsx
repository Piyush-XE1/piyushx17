import type { CSSProperties, ReactNode } from "react";

/**
 * Text wrapped in *asterisks* in the content file is pulled out as an <em>
 * with the given class: "hl" draws a highlighter stroke behind it, "pen"
 * sets it in blue handwriting. Keeps emphasis in the copy, not the markup.
 */
export function withAccent(text: string, className = "hl"): ReactNode[] {
  return text
    .split(/(\*[^*]+?\*)/g)
    .filter(Boolean)
    .map((part, index) =>
      part.startsWith("*") && part.endsWith("*") ? (
        <em key={`${index}-${part}`} className={className}>
          {part.slice(1, -1)}
        </em>
      ) : (
        <span key={`${index}-${part}`}>{part}</span>
      ),
    );
}

/**
 * Heading copy, one span per word so the words can land one after another.
 * The *asterisk* phrase becomes a single handwritten <em>, with `underline`
 * placed inside it.
 */
export function inWords(text: string, underline?: ReactNode): ReactNode[] {
  let order = 0;
  return text
    .split(/(\*[^*]+?\*|\s+)/g)
    .filter(Boolean)
    .map((part, index) => {
      if (!part.trim()) return " ";
      const style = { "--i": order++ } as CSSProperties;
      return part.startsWith("*") ? (
        <em key={index} className="pen" style={style}>
          {part.slice(1, -1)}
          {underline}
        </em>
      ) : (
        <span key={index} className="word" style={style}>
          {part}
        </span>
      );
    });
}
