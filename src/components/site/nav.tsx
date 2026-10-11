import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { portfolio } from "@/data/portfolio";

const NAV = [
  { href: "#about", label: "About", id: "about" },
  { href: "#work", label: "Work", id: "work" },
  { href: "#milestones", label: "Milestones", id: "milestones" },
  { href: "#skills", label: "Toolkit", id: "skills" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const sections = NAV.map(n => document.getElementById(n.id)).filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-20% 0px -50% 0px" });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return <nav aria-label="Main navigation" className={cn("editorial-nav", scrolled && "nav-scrolled")}><div className="page-width nav-inner"><a href="#top" className="nav-brand" aria-label={`${portfolio.identity.name}, back to top`}>{portfolio.identity.initials}<span className="nav-brand-caption">The personal portfolio</span></a><a href="#contact" className="nav-contact">Let's talk<ArrowUpRight aria-hidden="true" /></a><div className="nav-items">{NAV.map(item => <a key={item.id} href={item.href} aria-current={active === item.id ? "location" : undefined} className={cn("nav-link", active === item.id && "nav-link-active")}>{item.label}</a>)}</div></div></nav>;
}
