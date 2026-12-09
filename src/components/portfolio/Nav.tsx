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
import { withAccent } from "@/lib/text";
import { ArrowIcon } from "./ArrowIcon";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const tier = useMotionTier();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const brandRef = useMagnetic<HTMLAnchorElement>(tier === "full", 6);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // The hero (#top) is watched too, so scrolling back up past About clears the
    // highlight instead of leaving the last section marked as current.
    const sections = ["top", ...portfolio.nav.map((item) => item.id)]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-38% 0px -57% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;

    lockScroll(true);
    const menu = menuRef.current;
    const links = menu?.querySelectorAll<HTMLElement>("[data-menu-link]");
    const firstLink = links?.[0];
    const frame = window.requestAnimationFrame(() => firstLink?.focus());

    let tween: gsap.core.Tween | null = null;
    if (links?.length && tier === "full" && !prefersReducedMotion() && bootGsap()) {
      tween = gsap.fromTo(
        links,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: DUR.base,
          stagger: 0.055,
          ease: "px",
        },
      );
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !menu) return;

      const focusable = menu.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const toggle = toggleRef.current;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        toggle?.focus();
      } else if (event.shiftKey && document.activeElement === toggle) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        toggle?.focus();
      } else if (!event.shiftKey && document.activeElement === toggle) {
        event.preventDefault();
        first.focus();
      }
    };

    const onDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    desktop.addEventListener("change", onDesktop);
    window.addEventListener("keydown", onKey);

    return () => {
      window.cancelAnimationFrame(frame);
      tween?.kill();
      gsap.set(links ?? [], { clearProps: "all" });
      desktop.removeEventListener("change", onDesktop);
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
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
        className={["site-nav", scrolled ? "is-scrolled" : "", open ? "is-open" : ""].join(" ")}
      >
        <nav aria-label="Primary" className="frame site-nav-inner">
          <a
            ref={brandRef}
            href="#top"
            onClick={(event) => go(event, "top")}
            className="nav-brand"
            data-cursor="Top"
          >
            <span className="nav-brand-mark">{portfolio.identity.monogram}</span>
            <span className="nav-brand-name">{portfolio.identity.name}</span>
            <span className="nav-brand-role">/ Developer</span>
          </a>

          <ul className="nav-links">
            {portfolio.nav.map((item, index) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(event) => go(event, item.id)}
                  aria-current={active === item.id ? "location" : undefined}
                  className="nav-link"
                >
                  <span className="nav-link-index">{String(index + 1).padStart(2, "0")}</span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            onClick={(event) => go(event, "contact")}
            className="nav-contact"
            data-cursor="Contact"
          >
            <span>Let's talk</span>
            <ArrowIcon />
          </a>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="nav-toggle"
            data-cursor={open ? "Close" : "Menu"}
          >
            <span>{open ? "Close" : "Menu"}</span>
            <span className="nav-toggle-icon" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </nav>
      </header>

      <div id="site-menu" ref={menuRef} hidden={!open} className="mobile-menu">
        <div className="frame mobile-menu-inner">
          <p className="meta mobile-menu-label">Index / {portfolio.identity.name}</p>

          <ul className="mobile-menu-links">
            {portfolio.nav.map((item, index) => (
              <li key={item.id} className="mask">
                <a
                  data-menu-link
                  href={`#${item.id}`}
                  onClick={(event) => go(event, item.id)}
                  className="mobile-menu-link"
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{item.label}</span>
                  <ArrowIcon direction="down-right" />
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-menu-footer" data-menu-link tabIndex={-1}>
            <p>{withAccent(portfolio.hero.line)}</p>
            <ul>
              {portfolio.contact.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer noopener">
                    <span>{link.label}</span>
                    <ArrowIcon />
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
