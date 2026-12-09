import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { portfolio } from "@/data/portfolio";
import { usePointerStretch } from "@/lib/kinetic";
import {
  bootGsap,
  hasFinePointer,
  prefersReducedMotion,
  scrollToId,
  useMotionTier,
} from "@/lib/motion";
import { withAccent } from "@/lib/text";
import { Letters } from "./Riso";
import { HeroStickers } from "./Stickers";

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

/** Text set around a circle that turns slowly, and faster while you scroll. */
function SpinBadge({ text }: { text: string }) {
  const ring = `${text} ✦ `;
  return (
    <a
      href="#contact"
      className="spin-badge"
      onClick={(event) => {
        event.preventDefault();
        scrollToId("contact");
      }}
    >
      <svg viewBox="0 0 200 200" aria-hidden="true" className="spin-badge-ring">
        <defs>
          <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text>
          <textPath href="#badge-circle" textLength="482" lengthAdjust="spacing">
            {ring}
          </textPath>
        </text>
      </svg>
      <span className="spin-badge-core" aria-hidden="true">
        ↘
      </span>
      <span className="sr-only">{text}. Get in touch</span>
    </a>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const blobRef = useRef<HTMLDivElement>(null);
  const tier = useMotionTier();
  const status = portfolio.hero.meta.find((item) => item.label === "Status")?.value ?? "";
  const outbound = [
    { label: "Email", href: `mailto:${portfolio.contact.email}` },
    ...portfolio.contact.links,
  ];

  usePointerStretch(nameRef, { base: 100, amp: 80, weight: 800, weightAmp: 100 });

  useEffect(() => {
    const section = sectionRef.current;
    const name = nameRef.current;
    if (!section || !name) return;
    const letters = name.querySelectorAll<HTMLElement>(".kl");
    const fades = section.querySelectorAll<HTMLElement>("[data-hero-fade]");

    if (tier === "reduced" || prefersReducedMotion() || !bootGsap()) {
      gsap.set([...letters, ...fades, name], { clearProps: "all" });
      return;
    }

    const ctx = gsap.context(() => {
      // Print run: letters drop in squeezed and far out of register, then
      // stretch to full width as the two plates slide together.
      gsap
        .timeline({ defaults: { ease: "px" }, delay: 0.15 })
        .fromTo(name, { "--intro": 46 }, { "--intro": 0, duration: 1.5, ease: "power3.out" }, 0)
        .fromTo(
          letters,
          { yPercent: 70, opacity: 0, "--w": 30, rotate: (i) => (i % 2 ? 8 : -6) },
          { yPercent: 0, opacity: 1, "--w": 100, rotate: 0, duration: 1.1, stagger: 0.055 },
          0,
        )
        .fromTo(
          fades,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.08 },
          0.55,
        );

      // Leaving the hero: the two lines slide apart and the letters stretch.
      const scrub = {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 0.5,
      };
      gsap.to(".hero-line-1", { xPercent: -14, ease: "none", scrollTrigger: scrub });
      gsap.to(".hero-line-2", { xPercent: 10, ease: "none", scrollTrigger: scrub });
      gsap.to(name, { "--stretch": 1, ease: "none", scrollTrigger: scrub });
    }, section);

    // A halftone moon that trails the cursor around the hero.
    const blob = blobRef.current;
    let cleanupBlob = () => {};
    if (blob && hasFinePointer()) {
      const x = gsap.quickTo(blob, "x", { duration: 1.4, ease: "power3.out" });
      const y = gsap.quickTo(blob, "y", { duration: 1.4, ease: "power3.out" });
      const onMove = (event: PointerEvent) => {
        const box = section.getBoundingClientRect();
        x(event.clientX - box.left - blob.offsetWidth / 2);
        y(event.clientY - box.top - blob.offsetHeight / 2);
      };
      section.addEventListener("pointermove", onMove);
      cleanupBlob = () => section.removeEventListener("pointermove", onMove);
    }

    return () => {
      cleanupBlob();
      ctx.revert();
    };
  }, [tier]);

  return (
    <section id="top" ref={sectionRef} aria-labelledby="hero-title" className="hero">
      <div ref={blobRef} className="hero-moon" aria-hidden="true" />

      <div className="wrap hero-inner">
        <p className="hero-kicker" data-hero-fade>
          {portfolio.hero.eyebrow}
        </p>

        <h1 id="hero-title" ref={nameRef} className="hero-name">
          <span className="sr-only">{portfolio.identity.name}</span>
          <span className="hero-line hero-line-1">
            <Letters text={portfolio.identity.firstName} />
          </span>
          <span className="hero-line hero-line-2">
            <Letters text={portfolio.identity.lastName} />
            <span className="hero-dot" aria-hidden="true" />
          </span>
        </h1>

        <div className="hero-lower">
          <HeroStickers />
          <p className="hero-statement" data-hero-fade>
            {withAccent(portfolio.hero.line)}
          </p>
          <div className="hero-badge-slot" data-hero-fade>
            <SpinBadge text={status} />
          </div>
        </div>

        <div className="hero-colophon" data-hero-fade>
          <p className="hero-bio">{portfolio.hero.bio}</p>
          <dl className="hero-facts">
            {portfolio.hero.meta.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
            <div>
              <dt>Local time</dt>
              <dd>
                <LiveClock />
              </dd>
            </div>
          </dl>
          <ul className="hero-links">
            {outbound.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="squiggle"
                  {...(link.href.startsWith("mailto:")
                    ? {}
                    : { target: "_blank", rel: "noreferrer noopener" })}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
