import { useEffect, useRef } from "react";

import { useFinePointer, useMotionTier } from "@/lib/motion";

/**
 * Custom cursor: a 6px dot that follows the pointer, and — over anything
 * interactive — grows into a 76px labelled ring. Fine pointers only, so touch
 * devices keep their native behaviour. The label comes from data-cursor
 * (defaults to "Open").
 */
export function Cursor() {
  const fine = useFinePointer();
  const tier = useMotionTier();
  const hostRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!fine || tier === "reduced") return;

    const host = hostRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!host || !ring || !dot || !label) return;

    const html = document.documentElement;
    html.classList.add("has-cursor");

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const dotPos = { ...target };
    const ringPos = { ...target };
    let visible = false;
    let raf = 0;

    const setVisible = (next: boolean) => {
      if (visible === next) return;
      visible = next;
      host.style.opacity = next ? "1" : "0";
    };

    const tick = () => {
      // two speeds = physical: the dot is tight, the ring lags behind it
      dotPos.x += (target.x - dotPos.x) * 0.35;
      dotPos.y += (target.y - dotPos.y) * 0.35;
      ringPos.x += (target.x - ringPos.x) * 0.16;
      ringPos.y += (target.y - ringPos.y) * 0.16;

      dot.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0)`;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const interactive = (event: PointerEvent) => {
      const el = event.target as HTMLElement | null;
      return el?.closest<HTMLElement>("a, button, [data-cursor], input, textarea") ?? null;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      target.x = event.clientX;
      target.y = event.clientY;
      setVisible(true);
    };

    const onOver = (event: PointerEvent) => {
      const el = interactive(event);
      if (!el) {
        html.classList.remove("cursor-active");
        return;
      }
      const text = el.dataset.cursor ?? "Open";
      if (label.textContent !== text) label.textContent = text;
      html.classList.add("cursor-active");
    };

    const onOut = (event: PointerEvent) => {
      const next = interactive(event);
      if (!next) html.classList.remove("cursor-active");
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      html.classList.remove("has-cursor", "cursor-active");
    };
  }, [fine, tier]);

  return (
    <div ref={hostRef} className="cursor" aria-hidden="true" style={{ opacity: 0 }}>
      <div ref={ringRef} className="cursor-ring">
        <span ref={labelRef} className="cursor-label">
          Open
        </span>
      </div>
      <div ref={dotRef} className="cursor-dot" />
    </div>
  );
}
