import type { ReactNode } from "react";

/**
 * Editorial accent: text wrapped in *asterisks* renders as an italic serif
 * <em>. Keeps headline emphasis in the content file instead of in components.
 */
export function withAccent(text: string): ReactNode[] {
  return text
    .split(/(\*[^*]+\*)/g)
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
