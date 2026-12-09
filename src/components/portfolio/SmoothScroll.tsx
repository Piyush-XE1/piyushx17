import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import { DUR, bootGsap, mediaMatches, prefersReducedMotion, scrollApi } from "@/lib/motion";

/**
 * Lenis inertia scroll on fine pointers, driven by GSAP's ticker so scroll,
 * ScrollTrigger and every tween share one clock.
 *
 * It also runs the page's "ink drift": scroll speed is turned into --mis on
 * <html>, the pixel offset between the two riso plates. Fast scrolling pulls
 * the inks out of register; at rest they settle back to a slight 1.5px offset.
 * This runs on touch devices too (it only needs scroll positions), and is off
 * entirely for reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    // tells the shell's failsafe that the app is alive (keeps reveal states)
    window.__pxMounted = true;

    if (prefersReducedMotion() || !bootGsap()) return;

    const root = document.documentElement;
    let lenis: Lenis | null = null;
    let raf: ((time: number) => void) | null = null;

    if (!mediaMatches("(pointer: coarse)")) {
      lenis = new Lenis({
        duration: DUR.slow,
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
        smoothWheel: true,
        autoRaf: false,
      });
      scrollApi.lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.lagSmoothing(0);
      raf = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(raf);
    }

    // webfonts change text metrics, so re-measure once they land
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    // --- ink drift ----------------------------------------------------------
    let lastY = window.scrollY;
    let drift = 0;
    let skew = 0;
    let written = "";
    const tick = () => {
      const y = window.scrollY;
      const speed = y - lastY;
      lastY = y;
      const targetDrift = Math.min(Math.abs(speed) * 0.3, 9);
      drift += (targetDrift - drift) * 0.14;
      skew += (Math.max(-6, Math.min(6, speed * 0.12)) - skew) * 0.12;
      // A custom property on <html> restyles the whole page, so only write
      // when the rounded value actually changes; at rest this is a no-op.
      const next = `${(1.5 + drift).toFixed(1)}|${skew.toFixed(1)}`;
      if (next === written) return;
      written = next;
      root.style.setProperty("--mis", (1.5 + drift).toFixed(1));
      root.style.setProperty("--skew", `${skew.toFixed(1)}deg`);
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      if (raf) gsap.ticker.remove(raf);
      lenis?.destroy();
      scrollApi.lenis = null;
      root.style.removeProperty("--mis");
      root.style.removeProperty("--skew");
    };
  }, []);

  return null;
}
