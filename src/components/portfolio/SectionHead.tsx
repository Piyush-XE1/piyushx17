/**
 * The hard grid made visible: a hairline that draws itself in on scroll, then a
 * mono label row — "(01) Work" on the left, a factual note on the right.
 * Reveals are driven by the parent section's useReveals() scope.
 */
export function SectionHead({
  label,
  note,
  className = "",
}: {
  label: string;
  note?: string;
  className?: string;
}) {
  return (
    <header className={className}>
      <div className="rule" data-rv="rule" />
      <div className="mt-5 flex items-baseline justify-between gap-6">
        <p className="meta text-paper/70">{label}</p>
        {note ? <p className="meta hidden text-right sm:block">{note}</p> : null}
      </div>
    </header>
  );
}
