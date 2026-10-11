import { useEffect, useRef, useState } from "react";

import { portfolio } from "@/data/portfolio";
import {
  isCalm,
  readCalmPreference,
  scrollToId,
  scrollToTop,
  setCalm,
  useMagnetic,
  useMotionTier,
} from "@/lib/motion";

const RAIL_ITEMS = [{ id: "top", label: "Top" }, ...portfolio.nav];

/**
 * Page-level controllers: a reading-progress hairline, a section rail that
 * tracks where you are, and a "calm motion" switch that quiets ambient motion
 * and is remembered between visits.
 */
export function Controls() {
  const tier = useMotionTier();
  const progressRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("top");
  const [calm, setCalmState] = useState(false);
  const calmRef = useMagnetic<HTMLButtonElement>(tier === "full", 6);

  // Restore the visitor's choice once, on the client.
  useEffect(() => {
    if (readCalmPreference()) setCalm(true);
    setCalmState(isCalm());
  }, []);

  // Reading progress, written straight to the transform to avoid re-renders.
  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Active section, from the same reading line the top nav uses.
  useEffect(() => {
    const sections = RAIL_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (section): section is HTMLElement => Boolean(section),
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const go = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    if (id === "top") scrollToTop();
    else scrollToId(id);
    window.history.replaceState(null, "", id === "top" ? "#top" : `#${id}`);
  };

  const toggleCalm = () => {
    const next = !calm;
    setCalm(next);
    setCalmState(next);
  };

  return (
    <>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />

      <nav className="section-rail" aria-label="Sections">
        <ol>
          {RAIL_ITEMS.map((item, index) => (
            <li key={item.id}>
              <a
                href={item.id === "top" ? "#top" : `#${item.id}`}
                onClick={(event) => go(event, item.id)}
                aria-current={active === item.id ? "location" : undefined}
                className="rail-link"
                data-cursor="Go"
              >
                <span className="rail-label">
                  <span className="rail-index">{String(index).padStart(2, "0")}</span>
                  {item.label}
                </span>
                <span className="rail-tick" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <button
        ref={calmRef}
        type="button"
        onClick={toggleCalm}
        aria-pressed={calm}
        aria-label="Calm motion"
        className="calm-toggle"
        data-cursor={calm ? "Play" : "Still"}
      >
        <span className="calm-toggle-dot" aria-hidden="true" />
        <span>{calm ? "Motion: still" : "Motion: on"}</span>
      </button>
    </>
  );
}
