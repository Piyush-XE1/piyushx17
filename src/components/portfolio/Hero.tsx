import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { portfolio } from "@/data/portfolio";
import { withAccent } from "@/lib/text";
import { bootGsap, prefersReducedMotion, scrollToId, useMotionTier, useTilt } from "@/lib/motion";
import { ArrowIcon } from "./ArrowIcon";

function LiveClock() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return <span className="tabular-nums">{time} IST</span>;
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const artworkRef = useRef<HTMLDivElement>(null);
  const tier = useMotionTier();
  const tiltRef = useTilt<HTMLDivElement>(tier === "full", 5);
  const outboundLinks = [
    ...(portfolio.contact.email
      ? [{ label: "Email", href: `mailto:${portfolio.contact.email}` }]
      : []),
    ...portfolio.contact.links,
  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // The per-character masks do the hiding for the name, so the row animates
    // directly. It is excluded here or the row would be translated twice: once
    // by this tween and again by the character timeline below.
    const lines = section.querySelectorAll<HTMLElement>(
      "[data-hero-line]:not(.hero-title-row) .rv-inner",
    );
    const extras = section.querySelectorAll<HTMLElement>("[data-hero-fade]:not(.hero-art)");
    const artwork = artworkRef.current;

    if (tier === "reduced" || prefersReducedMotion() || !bootGsap()) {
      gsap.set([...lines, ...extras, artwork, ...section.querySelectorAll(".hero-char-inner")], {
        clearProps: "all",
        opacity: 1,
        y: 0,
        yPercent: 0,
        rotate: 0,
      });
      return;
    }

    const ctx = gsap.context(() => {
      const chars = section.querySelectorAll<HTMLElement>(".hero-char-inner");
      const intro = gsap.timeline({ defaults: { ease: "px" }, delay: 0.08 });
      intro
        .fromTo(lines, { yPercent: 112, y: 0 }, { yPercent: 0, y: 0, duration: 1.05, stagger: 0.1 })
        .fromTo(
          chars,
          { yPercent: 106, rotate: 6, opacity: 0 },
          { yPercent: 0, rotate: 0, opacity: 1, duration: 0.9, stagger: 0.022 },
          0.06,
        )
        .fromTo(
          extras,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.07 },
          "-=0.72",
        );

      if (artwork) {
        intro.fromTo(
          artwork,
          { y: 18, rotate: 0, opacity: 0 },
          { y: 0, rotate: 5, opacity: 1, duration: 0.9 },
          0.18,
        );
        gsap.to(artwork, {
          yPercent: 9,
          rotate: 7,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [tier]);

  return (
    <section id="top" ref={sectionRef} aria-labelledby="hero-title" className="hero">
      <div className="frame hero-inner">
        <div className="hero-topline" data-hero-fade>
          <p className="meta">{portfolio.hero.eyebrow}</p>
          <p className="meta hero-folio">Portfolio / 2026</p>
        </div>

        <h1 id="hero-title" className="hero-title" aria-label={portfolio.identity.name}>
          <span className="mask hero-title-mask hero-title-row hero-title-row-first" data-hero-line>
            <span className="rv-inner hero-title-line hero-title-line-first">
              {portfolio.identity.firstName.split("").map((letter, index) => (
                <span key={`${letter}-${index}`} className="hero-char">
                  <span className="hero-char-inner">{letter}</span>
                </span>
              ))}
            </span>
          </span>
          <span className="mask hero-title-mask hero-title-row hero-title-row-last" data-hero-line>
            <span className="rv-inner hero-title-line hero-title-line-last">
              {portfolio.identity.lastName.split("").map((letter, index) => (
                <span key={`${letter}-${index}`} className="hero-char">
                  <span className="hero-char-inner">{letter}</span>
                </span>
              ))}
              <span className="hero-period" aria-hidden="true">
                .
              </span>
            </span>
          </span>
          <span className="hero-title-side-note" aria-hidden="true">
            <span>Field notes / 01</span>
            <span>{portfolio.hero.meta[0]?.value}</span>
          </span>
        </h1>

        <div className="hero-editorial-grid">
          <div className="hero-intro" data-hero-fade>
            <span className="hero-asterisk" aria-hidden="true">
              *
            </span>
            <p className="hero-statement">{withAccent(portfolio.hero.line)}</p>
            <a
              href="#work"
              className="arrow-link hero-work-link"
              onClick={(event) => {
                event.preventDefault();
                scrollToId("work");
                window.history.replaceState(null, "", "#work");
              }}
            >
              <span>Explore selected work</span>
              <ArrowIcon />
            </a>
          </div>

          <figure className="hero-art">
            <div
              ref={(node) => {
                artworkRef.current = node;
                tiltRef.current = node;
              }}
              className="hero-art-square"
              aria-hidden="true"
            >
              <span className="hero-art-issue">Portfolio / 2026</span>
              <span className="hero-art-monogram">{portfolio.identity.monogram}</span>
              <span className="hero-art-star">✳</span>
              <span className="hero-art-side">Ideas into software</span>
              <span className="hero-art-footer">{portfolio.hero.meta[0]?.value}</span>
            </div>
            <figcaption className="hero-art-caption" data-hero-fade>
              <span>{portfolio.hero.eyebrow}</span>
              <span>{portfolio.identity.role}</span>
            </figcaption>
          </figure>
        </div>

        <div className="hero-bottom" data-hero-fade>
          <div className="hero-bottom-cell hero-bio">
            <p className="meta hero-cell-label">Profile / 01</p>
            <p className="hero-bio-copy">{withAccent(portfolio.hero.bio)}</p>
          </div>

          <div className="hero-bottom-cell hero-details">
            <p className="meta hero-cell-label">Details / 02</p>
            <dl className="hero-meta">
              {portfolio.hero.meta.map((item) => (
                <div key={item.label} className="hero-meta-row">
                  <dt>{item.label}</dt>
                  <dd>
                    {item.label === "Status" ? (
                      <span className="status-dot" aria-hidden="true" />
                    ) : null}
                    {item.value}
                  </dd>
                </div>
              ))}
              <div className="hero-meta-row">
                <dt>Local time</dt>
                <dd>
                  <LiveClock />
                </dd>
              </div>
            </dl>
          </div>

          <div className="hero-bottom-cell hero-outbound">
            <p className="meta hero-cell-label">Elsewhere / 03</p>
            <ul>
              {outboundLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={link.href.startsWith("mailto:") ? undefined : "noreferrer noopener"}
                  >
                    <span>{link.label}</span>
                    <ArrowIcon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
