export function ArrowIcon({
  direction = "up-right",
}: {
  direction?: "up-right" | "down-right" | "up";
}) {
  const path =
    direction === "down-right"
      ? "M4 4l8 8M5 12h7V5"
      : direction === "up"
        ? "M8 13V3M4 7l4-4 4 4"
        : "M4 12l8-8M5 4h7v7";

  return (
    <svg className="arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d={path} stroke="currentColor" strokeWidth="1.35" strokeLinecap="square" />
    </svg>
  );
}
