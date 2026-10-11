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
    <header className={`section-head ${className}`}>
      <div className="rule" data-rv="rule" />
      <div className="section-head-meta">
        <p className="section-head-label">{label}</p>
        {note ? <p className="section-head-note">{note}</p> : null}
      </div>
    </header>
  );
}
