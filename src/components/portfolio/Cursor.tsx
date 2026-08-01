import { useEffect, useRef } from "react";

/**
 * Cursor: a precise dot, a lagging ring, and a short light trail.
 * Elements marked data-magnetic pull the ring in and expand it.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const trail = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const soft = { ...target };
    const points: { x: number; y: number; life: number }[] = [];
    let hover = false;
    let raf = 0;

    const canvas = trail.current;
    const ctx = canvas?.getContext("2d") ?? null;
    const resize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      points.push({ x: e.clientX, y: e.clientY, life: 1 });
      if (points.length > 26) points.shift();
      const el = (e.target as HTMLElement)?.closest?.("[data-magnetic]");
      hover = Boolean(el);
    };

    const tick = () => {
      soft.x += (target.x - soft.x) * 0.14;
      soft.y += (target.y - soft.y) * 0.14;

      if (dot.current) dot.current.style.transform = `translate3d(${target.x}px,${target.y}px,0)`;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${soft.x}px,${soft.y}px,0) scale(${hover ? 1.9 : 1})`;
        ring.current.style.opacity = hover ? "0.95" : "0.5";
      }

      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.lineCap = "round";
        for (let i = 1; i < points.length; i += 1) {
          const a = points[i - 1];
          const b = points[i];
          const t = i / points.length;
          ctx.strokeStyle = `rgba(6,182,212,${0.16 * t})`;
          ctx.lineWidth = 2.4 * t;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        if (points.length && Math.random() > 0.35) points.shift();
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <canvas ref={trail} className="pointer-events-none fixed inset-0 z-[80] hidden md:block" />
      <div ref={ring} className="cursor-ring" aria-hidden />
      <div ref={dot} className="cursor-dot" aria-hidden />
    </>
  );
}
