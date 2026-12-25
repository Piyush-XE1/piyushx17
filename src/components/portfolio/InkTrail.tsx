import { useEffect, useRef } from "react";

import { mediaMatches, prefersReducedMotion } from "@/lib/motion";

/** How long a stroke takes to dry and vanish, in ms. */
const LIFE = 1100;

/**
 * The cursor writes on the hero in ballpoint, and the ink fades behind it.
 * Mouse only. The canvas sits under the text, and the frame loop runs only
 * while there is wet ink, so it costs nothing when the pointer is still.
 */
export function InkTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.closest("section");
    const pen = canvas?.getContext("2d");
    if (!canvas || !host || !pen) return;
    if (prefersReducedMotion() || !mediaMatches("(hover: hover) and (pointer: fine)")) return;

    let points: Array<{ x: number; y: number; at: number }> = [];
    let frame = 0;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = host.clientWidth * ratio;
      canvas.height = host.clientHeight * ratio;
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);

    const draw = () => {
      const now = performance.now();
      points = points.filter((point) => now - point.at < LIFE);
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
      pen.clearRect(0, 0, host.clientWidth, host.clientHeight);
      pen.strokeStyle = "#2340d8";
      pen.lineCap = "round";
      for (let i = 2; i < points.length; i++) {
        const [a, b, c] = [points[i - 2], points[i - 1], points[i]];
        // a pause means the pen was lifted
        if (c.at - b.at > 120 || b.at - a.at > 120) continue;
        const wet = 1 - (now - c.at) / LIFE;
        const speed = Math.hypot(c.x - b.x, c.y - b.y);
        pen.globalAlpha = wet * 0.75;
        pen.lineWidth = Math.max(1.1, 3.4 - speed * 0.05);
        pen.beginPath();
        pen.moveTo((a.x + b.x) / 2, (a.y + b.y) / 2);
        pen.quadraticCurveTo(b.x, b.y, (b.x + c.x) / 2, (b.y + c.y) / 2);
        pen.stroke();
      }
      frame = points.length ? window.requestAnimationFrame(draw) : 0;
    };

    const onMove = (event: PointerEvent) => {
      const box = host.getBoundingClientRect();
      points.push({
        x: event.clientX - box.left,
        y: event.clientY - box.top,
        at: performance.now(),
      });
      if (!frame) frame = window.requestAnimationFrame(draw);
    };
    host.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      host.removeEventListener("pointermove", onMove);
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className="ink-trail" aria-hidden="true" />;
}
