import type { CSSProperties } from "react";
import { ArrowUpRight, ArrowDown, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { CountUp, Reveal } from "./motion";
import { cn } from "@/lib/utils";

/* -------------------------------- helpers ------------------------------- */

function SectionHeading({ index, label, title }: { index: string; label: string; title?: string }) {
  return (
    <Reveal className="mb-14 md:mb-20">
      <div className="flex items-center gap-5">
        <span className="font-body text-[0.65rem] tracking-[0.4em] text-accent">{index}</span>
        <span className="h-px flex-1 bg-border" />
        <span className="font-body text-[0.65rem] tracking-[0.4em] text-muted-foreground uppercase">
          {label}
        </span>
      </div>
      {title && (
        <h2 className="mt-8 text-4xl leading-[1.05] tracking-tight md:text-6xl">{title}</h2>
      )}
    </Reveal>
  );
}

/* --------------------------------- hero ---------------------------------- */

export function Hero() {
  const { hero, identity } = portfolio;

  return (
    <header
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-center px-6 pt-24 pb-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* eyebrow */}
        <div
          className="hero-enter flex items-center gap-3"
          style={{ "--d": "80ms" } as CSSProperties}
        >
          <span className="pulse-dot h-2 w-2 rounded-full bg-accent" />
          <p className="font-body text-[0.68rem] tracking-[0.42em] text-muted-foreground uppercase">
            {hero.eyebrow}
          </p>
        </div>

        {/* masked line-by-line headline */}
        <h1 className="mt-9 text-[2.85rem] leading-[1.02] tracking-tight sm:text-6xl md:text-[5.2rem]">
          {hero.headline.map((line, i) => (
            <span key={i} className="mask-line">
              <span
                className={cn(line.accent && "font-display font-normal italic text-accent")}
                style={{ "--d": `${180 + i * 130}ms` } as CSSProperties}
              >
                {line.text}
              </span>
            </span>
          ))}
        </h1>

        {/* intro + CTAs */}
        <div className="mt-12 grid gap-10 md:grid-cols-[1.3fr_auto] md:items-end">
          <p
            className="hero-enter max-w-xl font-body text-base leading-relaxed text-muted-foreground md:text-lg"
            style={{ "--d": "720ms" } as CSSProperties}
          >
            {hero.intro}
          </p>

          <div
            className="hero-enter flex flex-wrap items-center gap-4"
            style={{ "--d": "840ms" } as CSSProperties}
          >
            <a href={hero.cta.href} className="btn-primary group">
              {hero.cta.label}
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <a href={hero.secondaryCta.href} className="btn-ghost group">
              {hero.secondaryCta.label}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        <div
          className="hero-enter mt-16 flex items-center gap-4 font-body text-[0.62rem] tracking-[0.4em] text-muted-foreground/70 uppercase"
          style={{ "--d": "980ms" } as CSSProperties}
        >
          <span className="h-px w-12 bg-accent/60" />
          {identity.name} — {identity.role}
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
        <span className="font-body text-[0.58rem] tracking-[0.5em] text-muted-foreground/60 uppercase">
          Scroll
        </span>
        <span className="scroll-cue" />
      </div>
    </header>
  );
}

/* -------------------------------- marquee -------------------------------- */

export function Marquee() {
  const items = portfolio.marquee;
  const row = [...items, ...items];

  return (
    <div
      className="marquee relative overflow-hidden border-y border-border py-5"
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max items-center whitespace-nowrap">
        {row.map((word, i) => (
          <span key={i} className="flex items-center gap-10 pr-10">
            <span className="font-body text-[0.7rem] tracking-[0.42em] text-muted-foreground uppercase">
              {word}
            </span>
            <span className="inline-block h-1 w-1 rotate-45 bg-accent/70" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------- about --------------------------------- */

export function About() {
  const { about } = portfolio;

  return (
    <section id="about" className="mx-auto w-full max-w-6xl px-6 py-28 md:py-36">
      <SectionHeading index="01" label="About" />

      <div className="grid gap-14 md:grid-cols-[1.5fr_1fr] md:gap-20">
        <div className="space-y-7">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 120}>
              <p className="font-body text-lg leading-relaxed text-foreground/85 md:text-xl">{p}</p>
            </Reveal>
          ))}
        </div>

        <div className="flex flex-col justify-end gap-10 border-border md:border-l md:pl-12">
          {about.stats.map((stat, i) => (
            <Reveal key={i} delay={i * 130}>
              <div className="border-b border-border pb-6">
                <div className="font-display text-5xl text-accent md:text-6xl">
                  <CountUp to={stat.value} suffix={stat.suffix ?? ""} />
                </div>
                <p className="mt-2 font-body text-[0.68rem] tracking-[0.28em] text-muted-foreground uppercase">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- work ---------------------------------- */

export function Work() {
  const { projects } = portfolio;

  return (
    <section id="work" className="mx-auto w-full max-w-6xl px-6 py-28 md:py-36">
      <SectionHeading index="02" label="Selected Work" title="Things I've shipped" />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={i * 130} className="h-full">
            <article className="work-card group relative flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card/40 p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/40 md:p-9">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-lg italic text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-body text-[0.62rem] tracking-[0.3em] text-muted-foreground uppercase">
                  {project.year}
                </span>
              </div>

              <h3 className="mt-7 text-3xl tracking-tight transition-colors duration-300 group-hover:text-accent md:text-4xl">
                {project.title}
              </h3>

              <p className="mt-4 flex-1 font-body text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-3.5 py-1 font-body text-[0.62rem] tracking-[0.18em] text-foreground/70 uppercase transition-colors duration-300 group-hover:border-accent/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex w-fit items-center gap-2 font-body text-[0.68rem] tracking-[0.28em] text-accent uppercase"
                >
                  <span className="link-sweep">Visit project</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------- milestones ------------------------------ */

export function Milestones() {
  const { milestones } = portfolio;

  return (
    <section id="milestones" className="mx-auto w-full max-w-6xl px-6 py-28 md:py-36">
      <SectionHeading index="03" label="Milestones" title="The road so far" />

      <Reveal className="relative">
        {/* growing timeline line */}
        <span className="timeline-line absolute top-1 bottom-1 left-[3px] w-px bg-gradient-to-b from-accent/70 via-border to-transparent md:left-[5px]" />

        <div className="space-y-14 pl-10 md:space-y-16 md:pl-14">
          {milestones.map((item, i) => (
            <Reveal key={i} delay={i * 140} className="relative">
              <span className="absolute top-2 -left-10 h-[7px] w-[7px] rotate-45 bg-accent md:-left-14" />
              <span className="font-body text-[0.62rem] tracking-[0.4em] text-accent uppercase">
                {item.year}
              </span>
              <h3 className="mt-3 text-2xl tracking-tight md:text-3xl">{item.title}</h3>
              <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* --------------------------------- skills -------------------------------- */

export function Skills() {
  const { skillGroups } = portfolio;

  return (
    <section id="skills" className="mx-auto w-full max-w-6xl px-6 py-28 md:py-36">
      <SectionHeading index="04" label="Toolkit" title="What I work with" />

      <div className="grid gap-6 md:grid-cols-3">
        {skillGroups.map((group, gi) => (
          <Reveal key={group.label} delay={gi * 120} className="h-full">
            <div className="group h-full rounded-lg border border-border bg-card/30 p-7 transition-all duration-500 hover:border-accent/40 md:p-8">
              <div className="flex items-center justify-between">
                <h3 className="font-body text-[0.7rem] tracking-[0.34em] text-accent uppercase">
                  {group.label}
                </h3>
                <span className="h-1 w-1 rotate-45 bg-accent/60 transition-transform duration-500 group-hover:rotate-[225deg]" />
              </div>
              <div className="mt-6 h-px w-full bg-border" />
              <ul className="mt-6 space-y-3.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 font-body text-sm text-foreground/80 transition-transform duration-300 hover:translate-x-1"
                  >
                    <span className="h-px w-4 bg-accent/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------- contact -------------------------------- */

export function Contact() {
  const { contact, identity } = portfolio;

  return (
    <section id="contact" className="mx-auto w-full max-w-6xl px-6 py-28 md:py-40">
      <SectionHeading index="05" label="Contact" />

      <Reveal>
        <h2 className="max-w-4xl text-4xl leading-[1.06] tracking-tight md:text-7xl">
          {contact.heading}{" "}
          <span className="font-display italic text-accent">{contact.headingAccent}</span>
        </h2>
      </Reveal>

      <Reveal delay={130}>
        <p className="mt-8 max-w-xl font-body text-base leading-relaxed text-muted-foreground md:text-lg">
          {contact.body}
        </p>
      </Reveal>

      <Reveal delay={240}>
        <a
          href={`mailto:${contact.email}`}
          className="group mt-12 inline-flex items-center gap-4 text-2xl text-foreground transition-colors duration-300 hover:text-accent md:text-4xl"
        >
          <Mail className="h-6 w-6 text-accent md:h-8 md:w-8" />
          <span className="link-sweep">{contact.email}</span>
          <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 md:h-7 md:w-7" />
        </a>
      </Reveal>

      <Reveal delay={330}>
        <div className="mt-12 flex flex-wrap gap-3">
          {contact.links
            .filter((link) => link.href)
            .map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 font-body text-[0.68rem] tracking-[0.24em] text-foreground/80 uppercase transition-all duration-300 hover:border-accent/60 hover:text-accent"
              >
                {link.label}
                <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
        </div>
      </Reveal>

      <Reveal delay={420}>
        <div className="mt-16 flex items-center gap-3 font-body text-[0.62rem] tracking-[0.3em] text-muted-foreground uppercase">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
          {identity.availability}
        </div>
      </Reveal>
    </section>
  );
}

/* --------------------------------- footer -------------------------------- */

export function Footer() {
  const { identity, footer } = portfolio;

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center">
        <p className="font-display text-xl">
          {identity.initials}
          <span className="text-accent">.</span>
        </p>
        <p className="font-body text-[0.62rem] tracking-[0.3em] text-muted-foreground uppercase">
          © {new Date().getFullYear()} {identity.name} · {footer.note}
        </p>
        <a
          href="#top"
          className="group inline-flex items-center gap-2 font-body text-[0.62rem] tracking-[0.3em] text-muted-foreground uppercase transition-colors hover:text-accent"
        >
          Back to top
          <ArrowUpRight className="h-3 w-3 -rotate-45 transition-transform duration-300 group-hover:-translate-y-1" />
        </a>
      </div>
    </footer>
  );
}
