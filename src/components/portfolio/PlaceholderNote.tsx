import type { ReactNode } from "react";

/**
 * Honest labelling for content that is still a placeholder, so nothing on the
 * page pretends to be finished work.
 */
export function PlaceholderNote({ children }: { children: ReactNode }) {
  return (
    <p className="meta mt-10 flex flex-wrap items-baseline gap-x-2 text-muted">
      <span className="text-paper">[REPLACE]</span>
      <span>{children}</span>
    </p>
  );
}
