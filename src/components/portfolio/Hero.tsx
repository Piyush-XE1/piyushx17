import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { portfolio } from "@/data/portfolio";
import { bootGsap, prefersReducedMotion, scrollToId, useMotionTier } from "@/lib/motion";
import { ArrowIcon } from "./ArrowIcon";
import { DotField } from "./DotField";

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

function AnchorButton({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "text";
}) {
  const id = href.slice(1);
  return (
    <a
      href={href}
      onClick={(event) => {
        event.preventDefault();
        scrollToId(id);
        window.history.replaceState(null, "", href);
      }}
      className={variant === "primary" ? "button-primary" : "arrow-link"}
      data-cursor="Go"
    >
      <span>{children}</span>
      <ArrowIcon direction="down-right" />
    </a>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const ornamentRef = useRef<HTMLDivElement>(null);
  const tier = useMotionTier();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const lines = section.querySelectorAll<HTMLElement>("[data-hero-line] .rv-inner");
    const extras = section.querySelectorAll<HTMLElement>("[data-hero-fade]");
    const ornament = ornamentRef.current;

    if (tier === "reduced" || prefersReducedMotion() || !bootGsap()) {
      gsap.set([...lines, ...extras, ornament], {
        clearProps: "all",
        opacity: 1,
        y: 0,
        yPercent: 0,
      });
      return;
    }

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "px" }, delay: 0.08 });
      intro
        .fromTo(lines, { yPercent: 112, y: 0 }, { yPercent: 0, y: 0, duration: 1.05, stagger: 0.1 })
        .fromTo(
          extras,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.07 },
          "-=0.72",
        );

      if (ornament) {
        intro.fromTo(
          ornament,
          { scale: 0.86, rotate: -8, opacity: 0 },
          { scale: 1, rotate: 0, opacity: 1, duration: 1.1 },
          0.18,
        );
        gsap.to(ornament, {
          yPercent: 20,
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
      <DotField className="hero-dots" />

      <div ref={ornamentRef} className="hero-orbit" aria-hidden="true">
        <span className="hero-orbit-code">{"{ }"}</span>
        <span className="hero-orbit-label">BUILD / TEST / LEARN</span>
      </div>

      <div className="frame hero-inner">
        <div className="hero-topline" data-hero-fade>
          <p className="meta text-paper">{portfolio.hero.eyebrow}</p>
          <p className="meta hero-folio">Portfolio / 2026</p>
        </div>

        <h1 id="hero-title" className="hero-title" aria-label={portfolio.identity.name}>
          <span className="mask hero-title-mask" data-hero-line>
            <span className="rv-inner hero-title-line">{portfolio.identity.firstName}</span>
          </span>
          <span className="hero-title-row">
            <span className="mask hero-title-mask" data-hero-line>
              <span className="rv-inner hero-title-line hero-title-line-serif">
                {portfolio.identity.lastName}
              </span>
            </span>
            <span className="hero-title-aside" data-hero-fade aria-hidden="true">
              <span>Software</span>
              <span>Developer</span>
            </span>
          </span>
        </h1>

        <div className="hero-bottom">
          <div className="hero-intro" data-hero-fade>
            <p className="hero-statement">{portfolio.hero.line}</p>
            <div className="hero-actions">
              <AnchorButton href="#work">Explore work</AnchorButton>
              <AnchorButton href="#contact" variant="text">
                Let's talk
              </AnchorButton>
            </div>
          </div>

          <dl className="hero-meta" data-hero-fade>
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

        <a
          href="#about"
          onClick={(event) => {
            event.preventDefault();
            scrollToId("about");
          }}
          className="hero-scroll"
          data-hero-fade
          data-cursor="Scroll"
        >
          <span>Scroll to discover</span>
          <span className="hero-scroll-line" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
