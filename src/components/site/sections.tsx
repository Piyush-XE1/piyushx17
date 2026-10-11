import type { CSSProperties } from "react";
import { ArrowUpRight, ArrowDown, Asterisk } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import editorialFold from "@/assets/editorial-fold.jpg";
import { CountUp, Reveal } from "./motion";

function SectionHeading({ index, label, title }: { index: string; label: string; title?: string }) {
  return <Reveal className="section-heading"><div className="section-meta"><span>{index} /</span><span>{label}</span></div>{title && <h2>{title}</h2>}</Reveal>;
}

export function Hero() {
  const { hero, identity } = portfolio;
  return <header id="top" className="editorial-hero page-width">
    <div className="hero-topline hero-enter"><p className="metadata">{hero.eyebrow}</p><span className="metadata">A work in progress ↗</span></div>
    <div className="hero-composition">
      <h1 className="hero-name mask-line"><span>{identity.name}<span className="name-period">.</span></span></h1>
      <div className="hero-art hero-enter" style={{ "--d": "240ms" } as CSSProperties}><img src={editorialFold} alt="An angular cobalt paper sculpture with sharp shadows on ivory paper" width={1024} height={1024} fetchPriority="high" /><span className="art-caption metadata">Fig. 01 — Ideas, taking shape.</span></div>
      <div className="hero-manifesto hero-enter" style={{ "--d": "350ms" } as CSSProperties}><Asterisk className="hero-asterisk" aria-hidden="true" /><h2>{hero.headline.map((line, i) => <span key={line.text} className={line.accent ? "serif-accent" : ""}>{line.text}{i < hero.headline.length - 1 && " "}</span>)}</h2></div>
    </div>
    <div className="hero-bottom hero-enter" style={{ "--d": "500ms" } as CSSProperties}><span className="metadata hero-role">{identity.role}<br /><span className="text-muted-foreground">Curiosity → Code → Creation</span></span><p>{hero.intro}</p><div className="hero-links"><a href={hero.cta.href} className="editorial-link">{hero.cta.label}<ArrowDown aria-hidden="true" /></a><a href={hero.secondaryCta.href} className="editorial-link secondary-link">{hero.secondaryCta.label}<ArrowUpRight aria-hidden="true" /></a></div></div>
  </header>;
}

export function Marquee() {
  return <div className="marquee editorial-marquee" aria-hidden="true"><div className="marquee-track">{[...portfolio.marquee, ...portfolio.marquee].map((word, i) => <span key={i}>{word}<Asterisk /></span>)}</div></div>;
}

export function About() {
  const { about } = portfolio;
  return <section id="about" className="page-width editorial-section about-section"><SectionHeading index="01" label="The person behind the prompts" /><div className="about-grid"><Reveal className="about-title"><h2>Always curious.<br /><em>Already building.</em></h2><span className="metadata">A little background / A lot of possibility</span></Reveal><div className="about-copy">{about.paragraphs.map((p, i) => <Reveal key={p} delay={i * 100}><p>{p}</p></Reveal>)}</div></div><div className="stats-row">{about.stats.map((stat, i) => <Reveal key={stat.label} delay={i * 90} className="stat-item"><span className="stat-number"><CountUp to={stat.value} suffix={stat.suffix ?? ""} /></span><span className="metadata">{stat.label}</span></Reveal>)}</div></section>;
}

function ProjectArtwork({ index, title, tags }: { index: number; title: string; tags: string[] }) {
  return <div className={`project-artwork ${index % 2 === 0 ? "artwork-code" : "artwork-type"}`} aria-hidden="true">{index % 2 === 0 ? <><div className="artwork-meta"><span>FROM THOUGHT TO THING</span><span>↗</span></div><div className="code-composition"><span className="code-brace">&#123;</span><span className="code-word">make<br /><em>it real.</em></span><span className="code-brace closing-brace">&#125;</span></div><div className="artwork-meta"><span>{tags.join(" / ")}</span><span>{String(index + 1).padStart(2, "0")}</span></div></> : <><span className="artwork-meta">AN EXPERIMENT IN POSSIBILITY</span><div className="type-composition"><span>What</span><em>if?</em><Asterisk /></div><span className="artwork-meta">{title} / {tags.join(" + ")}</span></>}</div>;
}

export function Work() {
  return <section id="work" className="page-width editorial-section work-section"><SectionHeading index="02" label="Selected work" title="Less theory. More things." /><div className="project-spreads">{portfolio.projects.map((project, i) => <Reveal key={project.title} className={`project-spread ${i % 2 ? "project-offset" : ""}`} delay={i * 100}><article><ProjectArtwork index={i} title={project.title} tags={project.tags} /><div className="project-caption"><span className="metadata">{String(i + 1).padStart(2, "0")} / {project.year}</span><div><h3>{project.title}</h3><p>{project.description}</p><ul className="project-tags">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></div>{project.link && <a href={project.link} target="_blank" rel="noreferrer" className="project-outbound" aria-label={`Visit ${project.title}`} title={`Visit ${project.title}`}><ArrowUpRight /></a>}</div>{project.link && <a href={project.link} target="_blank" rel="noreferrer" className="editorial-link project-visit">Visit project<ArrowUpRight aria-hidden="true" /></a>}</article></Reveal>)}</div></section>;
}

export function Milestones() {
  return <section id="milestones" className="inverse-section"><div className="page-width editorial-section"><SectionHeading index="03" label="Milestones" /><div className="milestones-grid"><Reveal className="milestones-intro"><span className="oversized-number" aria-hidden="true">03</span><h2>The road<br /><em>so far.</em></h2><Asterisk aria-hidden="true" /></Reveal><div className="milestones-list">{portfolio.milestones.map((item, i) => <Reveal key={`${item.year}-${item.title}`} delay={i * 100}><article className="milestone"><span className="metadata">{item.year}<span> / {String(i + 1).padStart(2, "0")}</span></span><h3>{item.title}</h3><p>{item.description}</p></article></Reveal>)}</div></div></div></section>;
}

export function Skills() {
  return <section id="skills" className="page-width editorial-section toolkit-section"><SectionHeading index="04" label="Toolkit" title="A growing set of possibilities." /><div className="toolkit-grid">{portfolio.skillGroups.map((group, i) => <Reveal key={group.label} delay={i * 100}><div className="toolkit-group"><div className="toolkit-label"><span className="metadata">{group.label}</span><span className="toolkit-index">0{i + 1}</span></div><ul>{group.items.map(item => <li key={item}><span>{item}</span><ArrowUpRight aria-hidden="true" /></li>)}</ul></div></Reveal>)}</div></section>;
}

export function Contact() {
  const { contact, identity } = portfolio;
  return <section id="contact" className="contact-section"><div className="page-width editorial-section"><SectionHeading index="05" label="Start a conversation" /><Reveal><h2 className="contact-title">{contact.heading}<br /><em>{contact.headingAccent}</em><ArrowUpRight aria-hidden="true" /></h2></Reveal><div className="contact-bottom"><Reveal><p>{contact.body}</p><span className="metadata availability"><span className="availability-dot" />{identity.availability}</span></Reveal><Reveal delay={120} className="contact-links"><a href={`mailto:${contact.email}`} className="contact-email">{contact.email}<ArrowUpRight aria-hidden="true" /></a><div className="social-links">{contact.links.filter(link => link.href).map(link => <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="editorial-link">{link.label}<ArrowUpRight aria-hidden="true" /></a>)}</div></Reveal></div></div></section>;
}

export function Footer() {
  const { identity, footer } = portfolio;
  return <footer className="page-width editorial-footer"><a href="#top" className="footer-monogram" aria-label="Back to top">{identity.initials}</a><p className="metadata">© {new Date().getFullYear()} {identity.name} · {footer.note}</p><a href="#top" className="editorial-link">Back to top<ArrowUpRight aria-hidden="true" /></a></footer>;
}
