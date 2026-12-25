import { useEffect, type RefObject } from "react";

/* ============================================================================
 *  MOTION
 *  --------------------------------------------------------------------------
 *  The page moves with CSS only: transitions and keyframes on transform and
 *  opacity, which the browser hands to the compositor, so they stay smooth on
 *  a mid-range phone even while the main thread is busy. Scrolling is native.
 *
 *  Script's only job is to say *when*: an IntersectionObserver adds .is-in to
 *  anything tagged data-reveal the first time it scrolls into view, and the
 *  stylesheet decides what that looks like.
 * ==========================================================================*/

declare global {
  interface Window {
    /** Set by the app on mount; the shell's failsafe watches for it. */
    __pxMounted?: boolean;
  }
}

/** matchMedia with a guard: SSR and any odd webview without it stay safe. */
export function mediaMatches(query: string): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia(query).matches;
}

export function prefersReducedMotion(): boolean {
  return mediaMatches("(prefers-reduced-motion: reduce)");
}

/**
 * Adds .is-in to every [data-reveal] element as it enters the viewport.
 * Hidden starting states only apply under html.js (see the boot script in
 * __root.tsx), so with no script, or reduced motion, everything is visible.
 */
export function useRevealObserver() {
  useEffect(() => {
    window.__pxMounted = true;
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!targets.length) return;
    if (typeof IntersectionObserver === "undefined" || prefersReducedMotion()) {
      targets.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/** Furthest a card leans toward the cursor, in degrees. */
const LEAN = 7;

/**
 * Leans any [data-tilt] card toward the mouse and moves its sheen. One shared
 * listener writes custom properties at most once a frame, only while the
 * pointer is on a card; the stylesheet does the easing.
 */
export function useTilt() {
  useEffect(() => {
    if (prefersReducedMotion() || !mediaMatches("(hover: hover) and (pointer: fine)")) return;
    let card: HTMLElement | null = null;
    let frame = 0;
    let x = 0;
    let y = 0;

    const flatten = () => {
      card?.style.removeProperty("--rx");
      card?.style.removeProperty("--ry");
      card = null;
    };
    const lean = () => {
      frame = 0;
      if (!card) return;
      const box = card.getBoundingClientRect();
      const px = Math.min(1, Math.max(0, (x - box.left) / box.width));
      const py = Math.min(1, Math.max(0, (y - box.top) / box.height));
      card.style.setProperty("--rx", `${((0.5 - py) * LEAN).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${((px - 0.5) * LEAN).toFixed(2)}deg`);
      card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
    };
    const onMove = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const over = target?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (over !== card) {
        flatten();
        card = over;
      }
      if (!card) return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(lean);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", flatten);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", flatten);
      window.cancelAnimationFrame(frame);
      flatten();
    };
  }, []);
}

/** Pauses an element's CSS animations while it is off screen. */
export function usePauseOffscreen(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      el.classList.toggle("is-paused", !entry.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
}

function scrollBehavior(): ScrollBehavior {
  return prefersReducedMotion() ? "auto" : "smooth";
}

/** Sections carry scroll-margin-top in CSS, so the fixed nav never covers them. */
export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: scrollBehavior() });
}

export function lockScroll(locked: boolean) {
  document.documentElement.classList.toggle("is-locked", locked);
}

/**
 * Project banners are still drawings that move only when loaded as
 * `banner.svg#play`. An animated image repaints every frame, so just one plays
 * at a time, for one short cycle: the print under the mouse, or on touch the one mid-screen.
 */
export function useLiveArt(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const board = ref.current;
    if (!board || prefersReducedMotion()) return;
    const artOf = (print: Element | null) =>
      print?.querySelector<HTMLImageElement>("img[data-art]") ?? null;
    let playing: HTMLImageElement | null = null;

    const play = (image: HTMLImageElement | null) => {
      if (image === playing) return;
      if (playing) playing.src = playing.src.split("#")[0];
      playing = image;
      if (image) image.src = `${image.src.split("#")[0]}#play`;
    };

    if (mediaMatches("(hover: hover) and (pointer: fine)")) {
      const onOver = (event: PointerEvent) =>
        play(artOf(event.target instanceof Element ? event.target.closest("article") : null));
      const onLeave = () => play(null);
      board.addEventListener("pointerover", onOver);
      board.addEventListener("pointerleave", onLeave);
      return () => {
        board.removeEventListener("pointerover", onOver);
        board.removeEventListener("pointerleave", onLeave);
        play(null);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const image = artOf(entry.target);
          if (entry.isIntersecting) play(image);
          else if (image && image === playing) play(null);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    board.querySelectorAll("article").forEach((print) => observer.observe(print));
    return () => {
      observer.disconnect();
      play(null);
    };
  }, [ref]);
}

/** Holds the looping scenes (planes, stars) still while they're off screen. */
export function usePauseScenes() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-paused", !entry.isIntersecting);
      });
    });
    document.querySelectorAll("[data-scene]").forEach((scene) => observer.observe(scene));
    return () => observer.disconnect();
  }, []);
}
