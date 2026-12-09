import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { portfolio } from "@/data/portfolio";
import { bootGsap, lockScroll, prefersReducedMotion, scrollToId, scrollToTop } from "@/lib/motion";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Tucks away while reading down, comes back the moment you scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 240);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // The hero (#top) is watched too, so the highlight clears back at the top.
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
    const frame = window.requestAnimationFrame(() => links?.[0]?.focus());

    let tween: gsap.core.Tween | null = null;
    if (links?.length && !prefersReducedMotion() && bootGsap()) {
      tween = gsap.fromTo(
        links,
        { yPercent: 120, rotate: 6, "--w": 40 },
        { yPercent: 0, rotate: 0, "--w": 100, duration: 0.7, stagger: 0.06, ease: "px" },
      );
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !menu) return;
      const focusable = Array.from(menu.querySelectorAll<HTMLElement>("a[href]"));
      const toggle = toggleRef.current;
      if (toggle) focusable.unshift(toggle);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktop = window.matchMedia("(min-width: 60rem)");
    const onDesktop = (event: MediaQueryListEvent) => event.matches && setOpen(false);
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
  }, [open]);

  const go = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setOpen(false);
    if (id === "top") scrollToTop();
    else scrollToId(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <>
      <header
        className={[
          "nav",
          hidden && !open ? "is-hidden" : "",
          scrolled ? "is-scrolled" : "",
          open ? "is-open" : "",
        ].join(" ")}
      >
        <nav aria-label="Primary" className="wrap nav-inner">
          <a href="#top" onClick={(event) => go(event, "top")} className="nav-mark">
            <span className="nav-mark-stamp" aria-hidden="true">
              {portfolio.identity.monogram}
            </span>
            <span className="nav-mark-name">{portfolio.identity.name}</span>
          </a>

          <ul className="nav-links">
            {portfolio.nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(event) => go(event, item.id)}
                  aria-current={active === item.id ? "location" : undefined}
                  className="nav-link"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a href="#contact" onClick={(event) => go(event, "contact")} className="nav-cta">
            Let's talk
          </a>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="nav-toggle"
          >
            <span>{open ? "Close" : "Menu"}</span>
            <span className="nav-toggle-icon" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </nav>
      </header>

      <div id="site-menu" ref={menuRef} hidden={!open} className="menu">
        <div className="wrap menu-inner">
          <ul className="menu-links">
            {portfolio.nav.map((item) => (
              <li key={item.id}>
                <a
                  data-menu-link
                  href={`#${item.id}`}
                  onClick={(event) => go(event, item.id)}
                  className="menu-link"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="menu-socials">
            {portfolio.contact.links.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noreferrer noopener">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
