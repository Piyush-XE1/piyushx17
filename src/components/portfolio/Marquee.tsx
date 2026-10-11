import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { portfolio } from "@/data/portfolio";
import { bootGsap, hasFinePointer, isCalm, prefersReducedMotion } from "@/lib/motion";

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

/**
 * A duplicated track keeps the loop seamless. With JS it is driven by GSAP so
 * scrolling speeds it up and it eases back to rest; without JS (or with reduced
 * motion / calm mode) the CSS loop or a still track takes over.
 */
export function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !bootGsap() || prefersReducedMotion()) return;

    const loop = gsap.to(track, {
      xPercent: -50,
      duration: 34,
      ease: "none",
      repeat: -1,
    });

    // Scroll velocity nudges the timeScale up; it decays back to 1 smoothly.
    let velocity = 0;
    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        velocity = self.getVelocity();
      },
    });

    let pausedByHover = false;
    let speed = 1;
    const tick = () => {
      if (isCalm()) {
        loop.timeScale(0);
        return;
      }
      const target = pausedByHover ? 0 : 1 + Math.min(Math.abs(velocity) / 1400, 5);
      speed += (target - speed) * 0.08;
      velocity *= 0.92;
      loop.timeScale(speed);
    };
    gsap.ticker.add(tick);

    const onEnter = () => {
      if (hasFinePointer()) pausedByHover = true;
    };
    const onLeave = () => {
      pausedByHover = false;
    };
    const host = track.parentElement;
    host?.addEventListener("pointerenter", onEnter);
    host?.addEventListener("pointerleave", onLeave);

    return () => {
      gsap.ticker.remove(tick);
      host?.removeEventListener("pointerenter", onEnter);
      host?.removeEventListener("pointerleave", onLeave);
      trigger.kill();
      loop.kill();
      gsap.set(track, { clearProps: "transform" });
    };
  }, []);

  return (
    <section className="marquee" aria-label="Technical themes">
      <p className="sr-only">{portfolio.marquee.join(", ")}</p>
      <div ref={trackRef} className="marquee-track" aria-hidden="true">
        <MarqueeSet hidden />
        <MarqueeSet hidden />
      </div>
    </section>
  );
}
