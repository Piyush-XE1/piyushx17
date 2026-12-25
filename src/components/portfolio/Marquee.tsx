import { useRef } from "react";

import { portfolio } from "@/data/portfolio";
import { usePauseOffscreen } from "@/lib/motion";
import { Doodle } from "./Ink";

function Run({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="ribbon-run" aria-hidden={hidden || undefined}>
      {portfolio.marquee.map((item) => (
        <li key={item} className="ribbon-item">
          {item}
          <Doodle kind="star" className="ribbon-star" />
        </li>
      ))}
    </ul>
  );
}

/**
 * Two crossed bands. They loop with a CSS keyframe on transform, which runs on
 * the compositor, and pause while they're off screen.
 */
export function Marquee() {
  const bandRef = useRef<HTMLDivElement>(null);
  usePauseOffscreen(bandRef);

  return (
    <div ref={bandRef} className="ribbon-wrap">
      {/* a second strip crossing behind, running the other way */}
      <div className="ribbon ribbon-back" aria-hidden="true">
        <div className="ribbon-track">
          <Run hidden />
          <Run hidden />
        </div>
      </div>
      <div className="ribbon">
        <div className="ribbon-track">
          <Run />
          <Run hidden />
        </div>
      </div>
    </div>
  );
}
