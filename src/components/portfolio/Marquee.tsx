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
 * One ink band across the page. It loops with a CSS keyframe on transform,
 * which runs on the compositor, and pauses while it's off screen.
 */
export function Marquee() {
  const bandRef = useRef<HTMLDivElement>(null);
  usePauseOffscreen(bandRef);

  return (
    <div ref={bandRef} className="ribbon-wrap">
      <div className="ribbon">
        <div className="ribbon-track">
          <Run />
          <Run hidden />
        </div>
      </div>
    </div>
  );
}
