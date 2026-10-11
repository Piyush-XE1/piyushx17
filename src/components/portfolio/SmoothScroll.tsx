import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import { DUR, bootGsap, mediaMatches, prefersReducedMotion, scrollApi } from "@/lib/motion";

/**
 * Lenis inertia scroll, driven by GSAP's ticker so smooth scroll, ScrollTrigger
 * and every tween share one clock (no double rAF, no jitter).
 *
 * Reduced motion and coarse pointers → no Lenis: the document scrolls natively
 * and ScrollTrigger listens to the normal scroll event.
 */
export function SmoothScroll() {
  useEffect(() => {
    // tells the shell's failsafe that the app is alive (keeps reveal states)
    window.__pxMounted = true;

    if (prefersReducedMotion() || mediaMatches("(pointer: coarse)") || !bootGsap()) return;

    const lenis = new Lenis({
      duration: DUR.slow,
      // power-out easing, matching the site's cubic-bezier(0.22, 1, 0.36, 1)
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.3,
      autoRaf: false,
    });

    scrollApi.lenis = lenis;
    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    // webfonts change text metrics — re-measure once they land (no layout shift)
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    gsap.ticker.lagSmoothing(0);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);

    return () => {
      gsap.ticker.remove(raf);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      scrollApi.lenis = null;
    };
  }, []);

  return null;
}
