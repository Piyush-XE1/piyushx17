import { useRef } from "react";

import { portfolio } from "@/data/portfolio";
import { scrollToTop, useMagnetic, useMotionTier, useReveals } from "@/lib/motion";
import { SectionHead } from "./SectionHead";

/* ---------------------------------------------------------------------------
 *  CONTACT — a massive email link. Hovering rolls each letter up into an accent
 *  copy (pure CSS, staggered by index), and the link itself pulls toward the
 *  cursor by up to 12px.
 * -------------------------------------------------------------------------*/

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const tier = useMotionTier();
  const emailRef = useMagnetic<HTMLAnchorElement>(tier === "full", 12);

  useReveals(sectionRef);

  const { contact } = portfolio;
  const characters = contact.email.split("");

  return (
    <section id="contact" ref={sectionRef} aria-labelledby="contact-heading" className="py-rhythm">
      <div className="frame">
        <SectionHead label={contact.label} note={contact.note} className="mb-16 md:mb-24" />
        <h2 id="contact-heading" className="sr-only">
          Contact
        </h2>

        <p className="meta flex flex-wrap items-baseline gap-x-3">
          <span>{contact.eyebrow}</span>
          <span className="text-paper">[REPLACE]</span>
        </p>

        <a
          ref={emailRef}
          href={`mailto:${contact.email}`}
          data-cursor="Email"
          aria-label={`Email ${contact.email}`}
          className="roll-link dsp dsp-email mt-6 inline-flex max-w-full flex-wrap text-paper md:mt-8"
        >
          <span aria-hidden="true" className="roll flex-wrap">
            {characters.map((character, index) => (
              <span
                key={`${character}-${index}`}
                className="roll-char"
                style={{ "--i": index } as React.CSSProperties}
              >
                <span>{character === " " ? "\u00A0" : character}</span>
                <span>{character === " " ? "\u00A0" : character}</span>
              </span>
            ))}
          </span>
          <span className="sr-only">{contact.email}</span>
        </a>

        <p className="body-copy mt-10 max-w-[46ch]">{contact.body}</p>

        <ul className="mt-14 flex flex-wrap gap-x-10 gap-y-4">
          {contact.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                data-cursor="Open"
                className="ulink meta-12 text-paper"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="meta mt-10">
          Email address is a placeholder — [REPLACE] it in src/data/portfolio.ts
        </p>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const tier = useMotionTier();
  const topRef = useMagnetic<HTMLButtonElement>(tier === "full", 8);

  return (
    <footer className="border-t border-hair">
      <div className="frame flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <p className="meta">
          © {new Date().getFullYear()} {portfolio.identity.name}
        </p>
        <p className="meta">
          {portfolio.contact.footer.note} · {portfolio.contact.footer.stack}
        </p>
        <button
          ref={topRef}
          type="button"
          onClick={scrollToTop}
          data-cursor="Top"
          className="meta-12 self-start text-paper transition-colors duration-500 hover:text-signal md:self-auto"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
