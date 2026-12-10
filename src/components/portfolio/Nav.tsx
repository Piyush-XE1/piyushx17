import { useEffect, useRef, useState } from "react";

import { portfolio } from "@/data/portfolio";
import { lockScroll, scrollToId, scrollToTop } from "@/lib/motion";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Tucks away while reading down, comes back on any scroll up. Classes are
  // written straight to the element so scrolling never re-renders React.
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 24);
      if (Math.abs(y - last) < 8) return;
      header.classList.toggle("is-hidden", y > last && y > 320);
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frame);
    };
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
    const frame = window.requestAnimationFrame(() =>
      menu?.querySelector<HTMLElement>("[data-menu-link]")?.focus({ preventScroll: true }),
    );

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
      desktop.removeEventListener("change", onDesktop);
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [open]);

  const go = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setOpen(false);
    // let the menu start closing before the page moves underneath it
    window.requestAnimationFrame(() => (id === "top" ? scrollToTop() : scrollToId(id)));
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <>
      <header ref={headerRef} className={open ? "nav is-open" : "nav"}>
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
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span className="nav-toggle-icon" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </nav>
      </header>

      <div
        id="site-menu"
        ref={menuRef}
        className={open ? "menu is-open" : "menu"}
        inert={!open}
        aria-hidden={!open}
      >
        <div className="wrap menu-inner">
          <ul className="menu-links">
            {portfolio.nav.map((item, index) => (
              <li key={item.id} style={{ "--i": index } as React.CSSProperties}>
                <a
                  data-menu-link
                  href={`#${item.id}`}
                  onClick={(event) => go(event, item.id)}
                  className="menu-link"
                >
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="menu-foot">
            <a href={`mailto:${portfolio.contact.email}`} className="menu-mail">
              say hi →
            </a>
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
      </div>
    </>
  );
}
