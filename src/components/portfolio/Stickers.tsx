import { useEffect, useRef, useState } from "react";

import { portfolio } from "@/data/portfolio";
import { prefersReducedMotion } from "@/lib/motion";
import { Laptop } from "./Sketches";

/**
 * A laptop lid covered in stickers that visitors can peel off and move.
 *
 * Purely decorative (aria-hidden, never focusable) and shown only on wide
 * screens, where the right side of the name has room.
 * Positions live in CSS custom properties, so dragging never re-renders React:
 * --dx/--dy carry the offset, --tilt leans the paper into the direction of
 * travel, and the stylesheet eases it flat again on release.
 */
export function HeroStickers() {
  const layerRef = useRef<HTMLDivElement>(null);
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    const reduced = prefersReducedMotion();
    let topZ = 10;
    const cleanups: Array<() => void> = [];

    layer.querySelectorAll<HTMLElement>("[data-sticker]").forEach((sticker) => {
      const offset = { x: 0, y: 0 };
      let drag: {
        id: number;
        startX: number;
        startY: number;
        originX: number;
        originY: number;
        minX: number;
        maxX: number;
        minY: number;
        maxY: number;
        lastX: number;
      } | null = null;

      const write = (tilt: number) => {
        sticker.style.setProperty("--dx", `${offset.x}px`);
        sticker.style.setProperty("--dy", `${offset.y}px`);
        sticker.style.setProperty("--tilt", `${tilt}deg`);
      };

      const onDown = (event: PointerEvent) => {
        if (event.button !== 0) return;
        event.preventDefault();
        // free to roam the whole hero, not just the strip they start in
        const bounds = (layer.closest("section") ?? layer).getBoundingClientRect();
        const box = sticker.getBoundingClientRect();
        drag = {
          id: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          originX: offset.x,
          originY: offset.y,
          // keep the whole sticker inside the hero
          minX: offset.x - (box.left - bounds.left),
          maxX: offset.x + (bounds.right - box.right),
          minY: offset.y - (box.top - bounds.top),
          maxY: offset.y + (bounds.bottom - box.bottom),
          lastX: event.clientX,
        };
        sticker.setPointerCapture(event.pointerId);
        sticker.style.zIndex = String(++topZ);
        sticker.classList.add("is-dragging");
      };

      const onMove = (event: PointerEvent) => {
        if (!drag || event.pointerId !== drag.id) return;
        const clamp = (value: number, min: number, max: number) =>
          Math.min(max, Math.max(min, value));
        offset.x = clamp(drag.originX + event.clientX - drag.startX, drag.minX, drag.maxX);
        offset.y = clamp(drag.originY + event.clientY - drag.startY, drag.minY, drag.maxY);
        const velocity = event.clientX - drag.lastX;
        drag.lastX = event.clientX;
        write(reduced ? 0 : Math.max(-14, Math.min(14, velocity * 0.9)));
      };

      const onUp = (event: PointerEvent) => {
        if (!drag || event.pointerId !== drag.id) return;
        const travelled = Math.abs(offset.x - drag.originX) + Math.abs(offset.y - drag.originY) > 4;
        drag = null;
        sticker.classList.remove("is-dragging");
        write(0);
        if (travelled) setMoved(true);
      };

      // Double-click sends a sticker back to where it started.
      const onReset = () => {
        offset.x = 0;
        offset.y = 0;
        write(0);
      };

      sticker.addEventListener("pointerdown", onDown);
      sticker.addEventListener("pointermove", onMove);
      sticker.addEventListener("pointerup", onUp);
      sticker.addEventListener("pointercancel", onUp);
      sticker.addEventListener("dblclick", onReset);
      cleanups.push(() => {
        sticker.removeEventListener("pointerdown", onDown);
        sticker.removeEventListener("pointermove", onMove);
        sticker.removeEventListener("pointerup", onUp);
        sticker.removeEventListener("pointercancel", onUp);
        sticker.removeEventListener("dblclick", onReset);
      });
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return (
    <div ref={layerRef} className="sticker-layer" aria-hidden="true">
      <Laptop />
      {portfolio.hero.stickers.map((sticker) => (
        <span
          key={sticker.text}
          data-sticker
          className={`sticker sticker-${sticker.tone}${sticker.round ? " is-round" : ""}`}
          style={
            {
              left: `${sticker.left}%`,
              top: `${sticker.top}%`,
              "--r": `${sticker.rotate}deg`,
            } as React.CSSProperties
          }
        >
          {sticker.text}
        </span>
      ))}
      <span className={moved ? "sticker-hint is-gone" : "sticker-hint"}>
        psst, these peel off ↗
      </span>
    </div>
  );
}
