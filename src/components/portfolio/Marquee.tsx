import { portfolio } from "@/data/portfolio";

function MarqueeSet({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="marquee-set" aria-hidden={hidden || undefined}>
      {portfolio.marquee.map((item, index) => (
        <span
          key={`${item}-${index}`}
          className={index % 2 ? "marquee-item is-outline" : "marquee-item"}
        >
          <span className="marquee-glyph" aria-hidden="true">
            ✦
          </span>
          {item}
        </span>
      ))}
    </div>
  );
}

/** A CSS-only, duplicated track keeps the loop seamless and works without JS. */
export function Marquee() {
  return (
    <section className="marquee" aria-label="Technical themes">
      <p className="sr-only">{portfolio.marquee.join(", ")}</p>
      <div className="marquee-track" aria-hidden="true">
        <MarqueeSet hidden />
        <MarqueeSet hidden />
      </div>
    </section>
  );
}
