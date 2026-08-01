import { lazy, Suspense, useEffect, useState } from "react";

const Scene = lazy(() => import("./Scene"));

export function SceneCanvas() {
  const [ready, setReady] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ??
        canvas.getContext("webgl") ??
        canvas.getContext("experimental-webgl");
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
    setReady(true);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <div
        className="absolute inset-0"
        style={{ background: "var(--gradient-veil)", animation: "veil-drift 18s ease-in-out infinite" }}
        aria-hidden="true"
      />
      {ready && supported && (
        <Suspense fallback={null}>
          <div className="absolute inset-0 opacity-55">
            <Scene />
          </div>
        </Suspense>
      )}
    </div>
  );
}
