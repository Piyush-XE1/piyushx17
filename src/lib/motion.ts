import { useEffect, useRef, useState, type RefObject } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* ============================================================================
 *  MOTION SYSTEM
 *  --------------------------------------------------------------------------
 *  One easing, three durations, everything else is composition.
 *
 *  Easing   cubic-bezier(0.22, 1, 0.36, 1) — as a CSS token (--ease-px) and as
 *           a registered GSAP CustomEase ("px"), so CSS and JS motion match.
 *  Durations 0.6s (fast) / 0.8s (base) / 1.1s (slow). Nothing longer.
 * ==========================================================================*/

export const EASE_NAME = "px";
/** CustomEase takes control points, not a cubic-bezier() string. */
const EASE_POINTS = "0.22, 1, 0.36, 1";
export const DUR = { fast: 0.6, base: 0.8, slow: 1.1 } as const;
const MAGNET_PULL = 12;

declare global {
  interface Window {
    /** Set by the app on mount; the shell's failsafe watches for it. */
    __pxMounted?: boolean;
  }
}

let booted = false;

/** Registers plugins + easing once, on the client only. */
export function bootGsap(): boolean {
  if (booted) return true;
  if (typeof window === "undefined") return false;
  gsap.registerPlugin(ScrollTrigger, CustomEase);
  CustomEase.create(EASE_NAME, EASE_POINTS);
  gsap.defaults({ ease: EASE_NAME, duration: DUR.base });
  ScrollTrigger.config({ ignoreMobileResize: true });
  booted = true;
  return true;
}

/** matchMedia with a guard: SSR and any odd webview without it stay safe. */
export function mediaQuery(query: string): MediaQueryList | null {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return null;
  return window.matchMedia(query);
}

export function mediaMatches(query: string): boolean {
  return mediaQuery(query)?.matches ?? false;
}

export function prefersReducedMotion(): boolean {
  return mediaMatches("(prefers-reduced-motion: reduce)");
}

export function hasFinePointer(): boolean {
  return mediaMatches("(pointer: fine)");
}

/** "full" = motion allowed. "reduced" = respect the OS preference, stay still. */
export function useMotionTier(): "full" | "reduced" {
  const [tier, setTier] = useState<"full" | "reduced">("full");

  useEffect(() => {
    const mq = mediaQuery("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const sync = () => setTier(mq.matches ? "reduced" : "full");
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return tier;
}

/** True once we know the device has a mouse/trackpad (never on touch). */
export function useFinePointer(): boolean {
  const [fine, setFine] = useState(false);

  useEffect(() => {
    const mq = mediaQuery("(pointer: fine)");
    if (!mq) return;
    const sync = () => setFine(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return fine;
}

/* ============================================================================
 *  REVEALS
 *  Tag an element with data-reveal and it gets .is-in the first time it comes
 *  into view; the stylesheet owns what that looks like. Hidden states only
 *  apply under html.js, so nothing is ever trapped invisible without JS.
 * ==========================================================================*/

export function useRevealObserver() {
  useEffect(() => {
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
      { rootMargin: "0px 0px -12% 0px", threshold: 0 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/* ============================================================================
 *  MAGNETIC PULL — max 12px, eased, fine pointers only.
 * ==========================================================================*/

export function useMagnetic<T extends HTMLElement>(
  enabled: boolean,
  max: number = MAGNET_PULL,
): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || !bootGsap() || prefersReducedMotion()) return;
    if (!hasFinePointer()) return;

    const setX = gsap.quickTo(el, "x", { duration: 0.7, ease: EASE_NAME });
    const setY = gsap.quickTo(el, "y", { duration: 0.7, ease: EASE_NAME });

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      setX(Math.max(-1, Math.min(1, dx)) * max);
      setY(Math.max(-1, Math.min(1, dy)) * max);
    };
    const onLeave = () => {
      setX(0);
      setY(0);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("blur", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("blur", onLeave);
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: "transform" });
    };
  }, [enabled, max]);

  return ref;
}

/* ============================================================================
 *  SCROLL API — Lenis is created once, sections talk to it through this.
 * ==========================================================================*/

type LenisLike = {
  scrollTo: (
    target: number | string | HTMLElement,
    options?: { duration?: number; offset?: number; immediate?: boolean },
  ) => void;
  stop: () => void;
  start: () => void;
  destroy: () => void;
};

export const scrollApi: { lenis: LenisLike | null } = { lenis: null };

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (scrollApi.lenis) {
    scrollApi.lenis.scrollTo(el, { duration: DUR.slow * 1.4, offset: 0 });
    return;
  }
  el.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}

export function scrollToTop() {
  if (scrollApi.lenis) {
    scrollApi.lenis.scrollTo(0, { duration: DUR.slow });
    return;
  }
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

export function lockScroll(locked: boolean) {
  if (scrollApi.lenis) {
    if (locked) scrollApi.lenis.stop();
    else scrollApi.lenis.start();
    return;
  }
  // no Lenis (reduced motion): fall back to plain overflow
  document.body.style.overflow = locked ? "hidden" : "";
}

/* ============================================================================
 *  TILT — a restrained 3D lean toward the pointer, plus a light sheen that
 *  follows it. Fine pointers only, and skipped for reduced-motion preferences.
 * ==========================================================================*/

export function useTilt<T extends HTMLElement>(enabled: boolean, max = 4): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || !bootGsap() || prefersReducedMotion() || !hasFinePointer()) return;

    // Own perspective, so the lean reads as 3D without relying on a parent rule.
    gsap.set(el, { transformPerspective: 1100 });
    const rotateX = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: EASE_NAME });
    const rotateY = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: EASE_NAME });

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      el.style.setProperty("--sheen-x", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--sheen-y", `${(py * 100).toFixed(1)}%`);
      rotateY((px - 0.5) * max * 2);
      rotateX(-(py - 0.5) * max * 2);
    };

    const onLeave = () => {
      rotateX(0);
      rotateY(0);
      el.style.removeProperty("--sheen-x");
      el.style.removeProperty("--sheen-y");
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(el, "rotationX,rotationY");
      gsap.set(el, { clearProps: "rotationX,rotationY" });
    };
  }, [enabled, max]);

  return ref;
}
