import { useEffect, useState } from "react";

import { portfolio } from "@/data/portfolio";
import { withAccent } from "@/lib/text";
import { Doodle } from "./Ink";
import { InkTrail } from "./InkTrail";
import { HeroPlane } from "./Sketches";
import { HeroStickers } from "./Stickers";

/** Local time in India, so a visitor can tell whether he's likely awake. */
function LiveClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p className={time ? "hero-time is-set" : "hero-time"}>
      it's <span className="tabular-nums">{time || "--:--"}</span> here in India
    </p>
  );
}

/**
 * The opening spread: the name is sketched in ballpoint between ruled guides,
 * then inked over the top. Everything here animates with CSS keyframes that start
 * on first paint, so the intro plays before the app has even hydrated.
 */
export function Hero() {
  const { hero, identity } = portfolio;
  const status = hero.meta.find((item) => item.label === "Status")?.value ?? "";
  const course = hero.meta.find((item) => item.label === "Course")?.value ?? "";

  return (
    <section id="top" aria-labelledby="hero-title" className="hero">
      <InkTrail />
      <div className="wrap hero-inner">
        <p className="hero-hi" aria-hidden="true">
          hi, I'm
          <Doodle kind="arrowDown" className="hero-hi-arrow" />
        </p>

        <h1 id="hero-title" className="hero-name">
          <span className="sr-only">{identity.name}</span>
          <span className="hero-line" aria-hidden="true">
            <span className="hero-sketch" data-text={identity.firstName} />
            <span className="hero-word">{identity.firstName}</span>
          </span>
          <span className="hero-line hero-line-2" aria-hidden="true">
            <span className="hero-sketch" data-text={identity.lastName} />
            <span className="hero-word">{identity.lastName}</span>
            <span className="hero-dot">.</span>
          </span>
        </h1>

        <div className="hero-lower">
          <p className="hero-statement">{withAccent(hero.line)}</p>

          <aside className="hero-note" aria-label="Availability">
            <span className="tape" aria-hidden="true" />
            <p className="hero-note-text">{status}</p>
            <p className="hero-note-meta">{course}</p>
          </aside>
        </div>

        <LiveClock />
        <HeroPlane />
        <HeroStickers />
      </div>
    </section>
  );
}
