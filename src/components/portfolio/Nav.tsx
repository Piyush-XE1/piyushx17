import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { portfolio } from "@/data/portfolio";
import {
  DUR,
  bootGsap,
  lockScroll,
  prefersReducedMotion,
  scrollToId,
  scrollToTop,
  useMagnetic,
  useMotionTier,
} from "@/lib/motion";

/* ---------------------------------------------------------------------------
 *  NAV — fixed, minimal, mix-blend-difference so it reads over anything.
 *  Mobile: a full-screen panel with staggered links.
 * -------------------------------------------------------------------------*/

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const tier = useMotionTier();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const brandRef = useMagnetic<HTMLAnchorElement>(tier === "full", 8);

  useEffect(() => {
    const ids = portfolio.nav.map((item) => item.id);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    lockScroll(true);
    const menu = menuRef.current;
    const links = menu?.querySelectorAll<HTMLElement>("[data-menu-link]");

    let tween: gsap.core.Tween | null = null;
    if (links?.length && tier === "full" && !prefersReducedMotion() && bootGsap()) {
      tween = gsap.fromTo(
        links,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: DUR.base,
          stagger: 0.06,
          ease: "px",
          delay: 0.08,
        },
      );
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      tween?.kill();
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
      gsap.set(links ?? [], { clearProps: "all" });
    };
  }, [open, tier]);

  const go = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setOpen(false);
    if (id === "top") scrollToTop();
    else scrollToId(id);
    window.history.replaceState(null, "", id === "top" ? "#top" : `#${id}`);
  };

  return (
    <>
      <header
        className={
          open
            ? "fixed inset-x-0 top-0 z-60 bg-ink"
            : "fixed inset-x-0 top-0 z-60 mix-blend-difference"
        }
      >
        <nav aria-label="Primary" className="frame flex h-14 items-center justify-between md:h-16">
          <a
            ref={brandRef}
            href="#top"
            onClick={(event) => go(event, "top")}
            data-cursor="Top"
            className="meta-12 inline-flex items-center gap-1 font-medium text-paper transition-colors duration-500"
          >
            <span>{portfolio.identity.monogram}</span>
            <span className="text-signal">/</span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {portfolio.nav.map((item, index) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(event) => go(event, item.id)}
                  aria-current={active === item.id ? "true" : undefined}
                  className={[
                    "meta-12 relative inline-flex items-baseline gap-2 transition-colors duration-500",
                    active === item.id ? "text-paper" : "text-muted hover:text-signal",
                  ].join(" ")}
                >
                  <span className="text-[9px] opacity-60">{`0${index + 1}`}</span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="site-menu"
            data-cursor={open ? "Close" : "Menu"}
            className="meta-12 text-paper transition-colors duration-500 hover:text-signal md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </nav>
      </header>

      <div
        id="site-menu"
        ref={menuRef}
        hidden={!open}
        className="fixed inset-0 z-50 bg-ink md:hidden"
      >
        <div className="frame flex h-full flex-col justify-between pt-24 pb-10">
          <ul className="flex flex-col">
            {portfolio.nav.map((item, index) => (
              <li key={item.id} className="mask border-b border-hair">
                <a
                  data-menu-link
                  href={`#${item.id}`}
                  onClick={(event) => go(event, item.id)}
                  className="dsp-2 flex items-baseline gap-4 py-4 text-paper"
                >
                  <span className="meta">{`0${index + 1}`}</span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-4">
            <a
              data-menu-link
              href={`mailto:${portfolio.contact.email}`}
              className="meta-12 text-paper underline decoration-hair-strong underline-offset-4"
            >
              {portfolio.contact.email}
            </a>
            <ul data-menu-link className="flex gap-6">
              {portfolio.contact.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="meta-12 text-muted underline decoration-hair-strong underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
