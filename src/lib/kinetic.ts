import { useEffect, type RefObject } from "react";

import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";

/**
 * Letters breathe toward the pointer: each `.kl` inside the container widens
 * and gets heavier the closer the cursor is, through the variable font's
 * width and weight axes (--w / --g). Widths are re-centred on their mean, so
 * as one letter swells its neighbours give the room back and the line keeps
 * roughly the same length instead of shoving the layout around.
 *
 * Fine pointers only, skipped for reduced motion. The loop runs only while
 * values are still moving and sleeps otherwise.
 */
export function usePointerStretch(
  containerRef: RefObject<HTMLElement | null>,
  { base = 100, amp = 70, weight = 800, weightAmp = 100, radius = 0.32 } = {},
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container || prefersReducedMotion() || !hasFinePointer()) return;

    const letters = Array.from(container.querySelectorAll<HTMLElement>(".kl"));
    if (!letters.length) return;

    let centres: { x: number; y: number }[] = [];
    const current = letters.map(() => 0);
    const target = letters.map(() => 0);
    const pointer = { x: 0, y: 0, inside: false };
    let raf = 0;

    // Centres are measured relative to the container at rest, so scrolling
    // never invalidates them; only a resize does.
    const measure = () => {
      const box = container.getBoundingClientRect();
      centres = letters.map((letter) => {
        const rect = letter.getBoundingClientRect();
        return {
          x: rect.left - box.left + rect.width / 2,
          y: rect.top - box.top + rect.height / 2,
        };
      });
    };

    const frame = () => {
      const box = container.getBoundingClientRect();
      const reach = Math.max(window.innerWidth * radius, 220);
      let mean = 0;
      for (let i = 0; i < letters.length; i++) {
        if (!pointer.inside) {
          target[i] = 0;
        } else {
          const dx = pointer.x - (box.left + centres[i].x);
          const dy = (pointer.y - (box.top + centres[i].y)) * 1.6;
          const falloff = Math.max(0, 1 - Math.hypot(dx, dy) / reach);
          target[i] = falloff * falloff;
        }
        mean += target[i];
      }
      mean /= letters.length;

      let moving = false;
      for (let i = 0; i < letters.length; i++) {
        const delta = target[i] - current[i];
        if (Math.abs(delta) > 0.002) moving = true;
        current[i] += delta * 0.16;
        const width = base + amp * (current[i] - mean * (pointer.inside ? 1 : 0));
        letters[i].style.setProperty("--w", width.toFixed(1));
        letters[i].style.setProperty("--g", (weight + weightAmp * current[i]).toFixed(0));
      }
      raf = moving ? requestAnimationFrame(frame) : 0;
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const box = container.getBoundingClientRect();
      const margin = 160;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.inside =
        event.clientX > box.left - margin &&
        event.clientX < box.right + margin &&
        event.clientY > box.top - margin &&
        event.clientY < box.bottom + margin;
      wake();
    };

    const onLeave = () => {
      pointer.inside = false;
      wake();
    };

    measure();
    const resize = new ResizeObserver(() => measure());
    resize.observe(container);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.fonts?.ready.then(measure);

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      letters.forEach((letter) => {
        letter.style.removeProperty("--w");
        letter.style.removeProperty("--g");
      });
    };
  }, [containerRef, base, amp, weight, weightAmp, radius]);
}
