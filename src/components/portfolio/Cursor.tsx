import { useEffect, useRef } from "react";

import { useFinePointer, useMotionTier } from "@/lib/motion";

/**
 * A labelled pointer companion for explicit data-cursor targets. The native
 * cursor remains untouched, so selection, controls and accessibility retain
 * their normal browser behaviour.
 */
export function Cursor() {
  const fine = useFinePointer();
  const tier = useMotionTier();
  const hostRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!fine || tier === "reduced") return;

    const host = hostRef.current;
    const label = labelRef.current;
    if (!host || !label) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const position = { ...target };
    let raf = 0;
    let active = false;

    const tick = () => {
      position.x += (target.x - position.x) * 0.2;
      position.y += (target.y - position.y) * 0.2;
      host.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const findTarget = (node: EventTarget | null) =>
      node instanceof HTMLElement ? node.closest<HTMLElement>("[data-cursor]") : null;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      target.x = event.clientX;
      target.y = event.clientY;
    };

    const onOver = (event: PointerEvent) => {
      const element = findTarget(event.target);
      if (!element) return;
      label.textContent = element.dataset.cursor || "Open";
      active = true;
      host.dataset.visible = "true";
    };

    const onOut = (event: PointerEvent) => {
      if (!active) return;
      if (findTarget(event.relatedTarget)) return;
      active = false;
      host.dataset.visible = "false";
    };

    const hide = () => {
      active = false;
      host.dataset.visible = "false";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerout", onOut, { passive: true });
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, [fine, tier]);

  return (
    <div ref={hostRef} className="cursor" data-visible="false" aria-hidden="true">
      <span ref={labelRef}>Open</span>
    </div>
  );
}
