import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { portfolio } from "@/data/portfolio";
import { bootGsap, prefersReducedMotion } from "@/lib/motion";

function Run({ items }: { items: readonly string[] }) {
  return (
    <div className="ribbon-run">
      {items.map((item, index) => (
        <span key={`${item}-${index}`} className="ribbon-item">
          {item}
          <svg className="ribbon-star" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 0l2.6 8.4L24 12l-9.4 3.6L12 24l-2.6-8.4L0 12l9.4-3.6z" />
          </svg>
        </span>
      ))}
    </div>
  );
}

/**
 * Two printed ribbons crossing the page, one pink and one blue, multiplied so
 * the overlap goes violet. They run in opposite directions; scroll speed
 * throws them forward and scroll direction flips them, then they ease back.
 */
export function Marquee() {
  const pinkRef = useRef<HTMLDivElement>(null);
  const blueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pink = pinkRef.current;
    const blue = blueRef.current;
    if (!pink || !blue || !bootGsap() || prefersReducedMotion()) return;

    const a = gsap.fromTo(
      pink,
      { xPercent: 0 },
      { xPercent: -50, duration: 38, ease: "none", repeat: -1 },
    );
    const b = gsap.fromTo(
      blue,
      { xPercent: -50 },
      { xPercent: 0, duration: 46, ease: "none", repeat: -1 },
    );

    let direction = 1;
    let boost = 0;
    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        direction = self.direction;
        boost = Math.min(Math.abs(self.getVelocity()) / 260, 7);
      },
    });

    let speed = 1;
    const tick = () => {
      speed += (direction * (1 + boost) - speed) * 0.08;
      boost *= 0.93;
      a.timeScale(speed);
      b.timeScale(speed);
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      trigger.kill();
      a.kill();
      b.kill();
      gsap.set([pink, blue], { clearProps: "transform" });
    };
  }, []);

  const items = portfolio.marquee;
  const reversed = [...items].reverse();

  return (
    <section className="ribbons" aria-label="Portfolio themes">
      <p className="sr-only">{items.join(", ")}</p>
      <div className="ribbon ribbon-pink" aria-hidden="true">
        <div ref={pinkRef} className="ribbon-track">
          <Run items={items} />
          <Run items={items} />
        </div>
      </div>
      <div className="ribbon ribbon-blue" aria-hidden="true">
        <div ref={blueRef} className="ribbon-track">
          <Run items={reversed} />
          <Run items={reversed} />
        </div>
      </div>
    </section>
  );
}
