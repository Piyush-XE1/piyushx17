import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("reveal", className)} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function SectionShell({
  id,
  index,
  heading,
  children,
}: {
  id: string;
  index: string;
  heading: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="relative mx-auto w-full max-w-5xl px-6 py-24 md:py-32">
      <Reveal>
        <div className="mb-3 flex items-baseline gap-4">
          <span className="font-body text-[0.65rem] tracking-[0.4em] text-primary/70">{index}</span>
          <div className="gold-rule flex-1" />
        </div>
        <h2 className="mb-12 text-4xl leading-none md:text-6xl">{heading}</h2>
      </Reveal>
      {children}
    </section>
  );
}
