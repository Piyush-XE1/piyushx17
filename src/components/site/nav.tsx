import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { portfolio } from "@/data/portfolio";

const NAV = [
  { href: "#about", label: "About", id: "about" },
  { href: "#work", label: "Work", id: "work" },
  { href: "#milestones", label: "Milestones", id: "milestones" },
  { href: "#skills", label: "Skills", id: "skills" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement =>
      Boolean(el),
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-38% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-border bg-background/70 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <a
          href="#top"
          className="font-display text-2xl tracking-tight text-foreground transition-colors hover:text-accent"
        >
          {portfolio.identity.initials}
          <span className="text-accent">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={cn(
                "nav-link relative font-body text-[0.7rem] tracking-[0.28em] uppercase transition-colors duration-300",
                active === item.id
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="group inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 font-body text-[0.65rem] tracking-[0.22em] text-foreground/80 uppercase transition-all duration-300 hover:border-accent/60 hover:text-accent md:px-5 md:py-2"
        >
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
          Hire me
        </a>
      </div>
    </nav>
  );
}
