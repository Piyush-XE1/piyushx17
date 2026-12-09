import type { ReactNode } from "react";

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
