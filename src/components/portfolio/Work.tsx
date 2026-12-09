import { useEffect, useRef } from "react";
import gsap from "gsap";

import { portfolio, type Project } from "@/data/portfolio";
import { bootGsap, prefersReducedMotion, useMotionTier, useTilt } from "@/lib/motion";
import { HandTag, Riso, StampHeading } from "./Riso";

const TONES = ["pink", "blue", "yellow"] as const;

function OutLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer noopener" className="poster-link">
      {children}
      <span aria-hidden="true"> ↗</span>
    </a>
  );
}

function Poster({ project, index }: { project: Project; index: number }) {
  const tier = useMotionTier();
  const artRef = useTilt<HTMLDivElement>(tier === "full", 5);
  const tone = TONES[index % TONES.length];
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className={`poster tone-${tone}`} aria-labelledby={`poster-${index}`}>
      <div ref={artRef} className="poster-art">
        {project.image ? (
          <span className="poster-print">
            <img
              src={project.image}
              alt={project.imageAlt}
              loading={index < 2 ? "eager" : "lazy"}
              decoding="async"
              className="poster-img"
            />
          </span>
        ) : null}
        <span className="poster-num" aria-hidden="true">
          {number}
        </span>
        {project.stage ? <span className="poster-stage">{project.stage}</span> : null}
      </div>

      <div className="poster-body">
        <p className="poster-year">{project.year}</p>
        <h3 id={`poster-${index}`} className="poster-title">
          <Riso text={project.title} />
        </h3>
        <p className="poster-desc">{project.description}</p>
        <p className="poster-stack">
          <span className="sr-only">Built with: </span>
          {project.stack.join(" / ")}
        </p>
        <div className="poster-links">
          {project.link ? (
            <OutLink href={project.link}>Visit the live site</OutLink>
          ) : (
            <span className="poster-na">No live link yet</span>
          )}
          {project.repository ? (
            <OutLink href={project.repository}>Read the code</OutLink>
          ) : (
            <span className="poster-na">Code not public</span>
          )}
        </div>
      </div>
    </article>
  );
}

export function Work() {
  const { work } = portfolio;
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tier = useMotionTier();

  // Wide screens: the posters run sideways while the page scrolls down, and
  // lean with the speed of the scroll. Narrow screens just stack them.
  useEffect(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track || tier === "reduced" || prefersReducedMotion() || !bootGsap()) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 64rem)", () => {
      const distance = () => track.scrollWidth - window.innerWidth;
      const lean = gsap.quickTo(track, "skewX", { duration: 0.5, ease: "power3.out" });

      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => lean(Math.max(-5, Math.min(5, self.getVelocity() / -500))),
          onScrubComplete: () => lean(0),
        },
      });

      const bar = pin.querySelector<HTMLElement>(".work-progress-fill");
      if (bar) {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: pin,
              start: "top top",
              end: () => `+=${distance()}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }
      return () => gsap.set(track, { clearProps: "transform" });
    });

    return () => mm.revert();
  }, [tier]);

  return (
    <section id="work" aria-labelledby="work-heading" className="work">
      <div className="wrap work-head">
        <HandTag>{work.note}</HandTag>
        <StampHeading id="work-heading" text={work.heading} className="section-title" />
        <p className="work-intro" data-reveal>
          {work.intro}
        </p>
      </div>

      <div ref={pinRef} className="work-pin">
        <div ref={trackRef} className="work-track">
          {work.projects.map((project, index) => (
            <Poster key={project.title} project={project} index={index} />
          ))}
        </div>
        <div className="work-progress" aria-hidden="true">
          <span className="work-progress-fill" />
        </div>
      </div>
    </section>
  );
}
