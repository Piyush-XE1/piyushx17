import { useEffect, useRef } from "react";

import { hasFinePointer, prefersReducedMotion, useMotionTier } from "@/lib/motion";

/* ---------------------------------------------------------------------------
 *  SIGNATURE MOTION — a field of small dots that ripples around the cursor.
 *
 *  Plain canvas 2D (no WebGL context to lose, ~2 kB of code): an evenly spaced
 *  grid, displaced by a damped ripple that follows the pointer, drifting on a
 *  slow sinusoid when idle. Colour stays paper at ~10% — the accent only
 *  appears within ~90px of the cursor. DPR capped at 2, paused when offscreen
 * or on a hidden tab, and skipped for reduced motion and touch-first devices.
 * -------------------------------------------------------------------------*/

const SPACING = 26; // px between dots (CSS px)
const DOT = 1.5; // base dot diameter
const INFLUENCE = 160; // cursor influence radius
const PUSH = 20; // max displacement, px
const ACCENT_R = 92; // radius where the accent starts mixing in

const INK_DIM = "rgba(23, 23, 23, 0.055)";
const INK_MID = "rgba(23, 23, 23, 0.11)";
const INK_HIGH = "rgba(23, 23, 23, 0.2)";
const SIGNAL_LOW = "rgba(49, 85, 231, 0.25)";
const SIGNAL_MID = "rgba(49, 85, 231, 0.5)";
const SIGNAL_HIGH = "rgba(49, 85, 231, 0.82)";

export function DotField({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tier = useMotionTier();

  useEffect(() => {
    if (tier === "reduced" || prefersReducedMotion() || !hasFinePointer()) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let baseX = new Float32Array(0);
    let baseY = new Float32Array(0);
    let outX = new Float32Array(0);
    let outY = new Float32Array(0);
    let outSize = new Float32Array(0);
    let outBucket = new Uint8Array(0);
    let raf = 0;
    let running = false;
    let onScreen = true;
    let time = 0;
    let last = 0;

    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const gap = width < 640 ? SPACING + 6 : SPACING;
      cols = Math.ceil(width / gap) + 2;
      rows = Math.ceil(height / gap) + 2;

      const count = cols * rows;
      baseX = new Float32Array(count);
      baseY = new Float32Array(count);
      outX = new Float32Array(count);
      outY = new Float32Array(count);
      outSize = new Float32Array(count);
      outBucket = new Uint8Array(count);

      const startX = (width - (cols - 1) * gap) / 2;
      const startY = (height - (rows - 1) * gap) / 2;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          baseX[i] = startX + c * gap;
          baseY[i] = startY + r * gap;
        }
      }
    };

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000 || 0, 0.05);
      last = now;
      time += dt;

      pointer.x += (pointer.tx - pointer.x) * 0.14;
      pointer.y += (pointer.ty - pointer.y) * 0.14;

      const count = cols * rows;
      for (let i = 0; i < count; i++) {
        const bx = baseX[i];
        const by = baseY[i];

        // idle drift: two slow waves, so the field is never dead still
        let x = bx + Math.sin(time * 0.32 + by * 0.012) * 2.6;
        let y = by + Math.cos(time * 0.27 + bx * 0.014) * 2.6;

        let accent = 0;
        if (pointer.active) {
          const dx = bx - pointer.x;
          const dy = by - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < INFLUENCE) {
            const falloff = 1 - dist / INFLUENCE;
            const ripple = Math.sin(dist * 0.055 - time * 2.6) * 0.5 + 0.5;
            const push = falloff * falloff * PUSH * (0.5 + 0.5 * ripple);
            const inv = 1 / (dist || 1);
            x += dx * inv * push;
            y += dy * inv * push;
            if (dist < ACCENT_R) {
              accent = Math.pow(1 - dist / ACCENT_R, 1.5);
            }
          }
        }

        outX[i] = x;
        outY[i] = y;
        outSize[i] = DOT * (1 + accent * 0.9);
        outBucket[i] =
          accent > 0.55
            ? 5
            : accent > 0.22
              ? 4
              : accent > 0.04
                ? 3
                : accent > 0
                  ? 2
                  : falloffBucket(bx, by, pointer);
      }

      ctx.clearRect(0, 0, width, height);

      // batched by colour bucket: 6 fill() calls per frame, not one per dot
      const colours = [INK_DIM, INK_MID, INK_HIGH, SIGNAL_LOW, SIGNAL_MID, SIGNAL_HIGH];
      for (let bucket = 0; bucket < colours.length; bucket++) {
        let started = false;
        for (let i = 0; i < count; i++) {
          if (outBucket[i] !== bucket) continue;
          if (!started) {
            ctx.beginPath();
            started = true;
          }
          const r = outSize[i] / 2;
          ctx.moveTo(outX[i] + r, outY[i]);
          ctx.arc(outX[i], outY[i], r, 0, Math.PI * 2);
        }
        if (started) {
          ctx.fillStyle = colours[bucket];
          ctx.fill();
        }
      }

      raf = requestAnimationFrame(draw);
    };

    // dots just outside the accent radius get a touch more ink than the field
    const falloffBucket = (x: number, y: number, p: { active: boolean; x: number; y: number }) => {
      if (!p.active) return 0;
      const dx = x - p.x;
      const dy = y - p.y;
      const d = Math.sqrt(dx * dx + dy * dy);
      return d < INFLUENCE + 70 ? 1 : 0;
    };

    const start = () => {
      if (running || !onScreen) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(draw);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      pointer.tx = event.clientX - rect.left;
      pointer.ty = event.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerOut = (event: PointerEvent) => {
      if (event.relatedTarget) return;
      pointer.active = false;
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    const resizeObserver = new ResizeObserver(() => build());
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        onScreen = entries[0]?.isIntersecting ?? false;
        if (onScreen) start();
        else stop();
      },
      { threshold: 0 },
    );

    build();
    resizeObserver.observe(canvas);
    intersectionObserver.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerout", onPointerOut);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [tier]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
