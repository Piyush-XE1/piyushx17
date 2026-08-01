import { lazy, Suspense, useEffect, useState } from "react";

const World = lazy(() => import("./World"));

/**
 * Layered atmosphere: CSS layers (fog, grain, scanline, vignette) always paint,
 * the WebGL world (stars, grid, beams, cortex, post-processing) mounts on top
 * only when the device can render it.
 */
export function WorldCanvas() {
  const [ready, setReady] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
    const id = window.setTimeout(() => setReady(true), 60);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      {ready && supported && (
        <Suspense fallback={null}>
          <div className="absolute inset-0">
            <World />
          </div>
        </Suspense>
      )}

      {/* volumetric fog */}
      <div
        aria-hidden
        className="absolute -inset-[20%] mix-blend-screen"
        style={{
          background:
            "radial-gradient(45% 40% at 62% 22%, color-mix(in oklab, var(--primary) 22%, transparent), transparent 70%), radial-gradient(38% 34% at 20% 78%, color-mix(in oklab, var(--violet) 16%, transparent), transparent 72%)",
          filter: "blur(40px)",
          animation: "fog-shift 26s ease-in-out infinite",
        }}
      />

      {/* noise texture */}
      <div
        aria-hidden
        className="grain absolute -inset-[10%] opacity-[0.05] mix-blend-overlay"
        style={{ animation: "grain-jitter 1.1s steps(3) infinite" }}
      />

      {/* slow scanline sweep */}
      <div
        aria-hidden
        className="absolute inset-x-0 h-[22vh] opacity-[0.05]"
        style={{
          background:
            "linear-gradient(180deg, transparent, color-mix(in oklab, var(--cyan) 55%, transparent), transparent)",
          animation: "scan 18s linear infinite",
        }}
      />

      {/* edge darkening — light emerges from darkness */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 45%, transparent 35%, var(--background) 100%)",
        }}
      />
    </div>
  );
}
