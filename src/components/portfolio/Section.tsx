import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/** Text/blocks emerging from darkness as they enter the frame. */
export function Emerge({
  children,
  className,
  delay = 0,
  y = 26,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 1 } : { opacity: 0, y, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
      transition={{ duration: 1.05, delay: delay / 1000, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * A scene, not a section: full viewport, parallax depth, no container box.
 */
export function Scene({
  id,
  label,
  children,
  className,
}: {
  id: string;
  label?: string;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [70, -70]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.15, 1, 1, 0.15]);

  return (
    <section
      ref={ref}
      id={id}
      className={cn("relative flex min-h-[100svh] w-full items-center px-7 py-28 md:px-16", className)}
    >
      {label && (
        <span className="micro absolute top-1/2 left-2 hidden -translate-y-1/2 -rotate-90 md:block">
          {label}
        </span>
      )}
      <motion.div style={{ y, opacity }} className="relative w-full">
        {children}
      </motion.div>
    </section>
  );
}

/** Magnetic wrapper: content leans toward the pointer. */
export function Magnetic({
  children,
  strength = 16,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  return (
    <span
      ref={ref}
      data-magnetic
      className={cn("inline-block will-change-transform", className)}
      onPointerMove={(e) => {
        if (reduced || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        ref.current.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`;
      }}
      onPointerLeave={() => {
        if (ref.current) {
          ref.current.style.transition = "transform 0.6s cubic-bezier(0.16,1,0.3,1)";
          ref.current.style.transform = "translate3d(0,0,0)";
          window.setTimeout(() => {
            if (ref.current) ref.current.style.transition = "";
          }, 600);
        }
      }}
    >
      {children}
    </span>
  );
}
