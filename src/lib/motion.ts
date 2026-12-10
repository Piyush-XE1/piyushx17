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
