import { useEffect, useRef, useState } from "react";

import { portfolio } from "@/data/portfolio";
import { prefersReducedMotion, scrollToTop } from "@/lib/motion";
import { Title } from "./Ink";
import { NightFlight, TornEdge } from "./Sketches";

const SCRAP_COLOURS = ["#2340d8", "#ffb81c", "#16171a", "#f6f2e9"];
const random = (min: number, max: number) => min + Math.random() * (max - min);

/**
 * A handful of paper scraps thrown up from a point, then dropped. Uses the
 * Web Animations API on transform and opacity only, so it never janks.
 */
function paperBurst(origin: HTMLElement | null) {
  if (!origin || prefersReducedMotion() || typeof origin.animate !== "function") return;
  const rect = origin.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  for (let index = 0; index < 18; index++) {
    const scrap = document.createElement("span");
    scrap.className = "paper-scrap";
    scrap.style.left = `${x}px`;
    scrap.style.top = `${y}px`;
    scrap.style.width = `${random(6, 13)}px`;
    scrap.style.height = `${random(4, 8)}px`;
    scrap.style.background = SCRAP_COLOURS[index % SCRAP_COLOURS.length];
    document.body.appendChild(scrap);

    // thrown upward in a fan, then gravity takes over
    const angle = random(-Math.PI * 0.9, -Math.PI * 0.1);
    const speed = random(80, 200);
    const dx = Math.cos(angle) * speed;
    const peak = Math.sin(angle) * speed;
    const spin = random(-480, 480);
    scrap
      .animate(
        [
          { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
          {
            transform: `translate(${dx * 0.6}px, ${peak}px) rotate(${spin * 0.4}deg)`,
            opacity: 1,
            easing: "cubic-bezier(0.5, 0, 0.9, 0.6)",
            offset: 0.35,
          },
          {
            transform: `translate(${dx}px, ${peak + random(140, 240)}px) rotate(${spin}deg)`,
            opacity: 0,
          },
        ],
        { duration: 1100, easing: "cubic-bezier(0.2, 0.7, 0.4, 1)" },
      )
      .finished.then(() => scrap.remove())
      .catch(() => scrap.remove());
  }
}

/** Copies the address and answers with a rubber stamp and a burst of scraps. */
function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard blocked (insecure context or denied): the mailto link still works.
      return;
    }
    setCopied(true);
    paperBurst(buttonRef.current);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={copy}
        className={copied ? "copy-email is-copied" : "copy-email"}
      >
        <span>{copied ? "Copied" : "Copy email"}</span>
        <span className="copy-stamp" aria-hidden="true">
          Copied ✓
        </span>
      </button>
      <span className="sr-only" role="status">
        {copied ? "Email address copied to the clipboard" : ""}
      </span>
    </>
  );
}

export function Contact() {
  const { contact, identity } = portfolio;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="section contact">
      <TornEdge variant={2} />
      <NightFlight />
      <div className="wrap">
        <Title
          id="contact-heading"
          className="contact-title"
          text={`${contact.headline.lead} *${contact.headline.emphasis}*`}
        />

        <div className="contact-desk">
          <div className="postcard" data-reveal data-tilt>
            <div className="postcard-message">
              <p className="postcard-text">{contact.body}</p>
              <p className="postcard-sign">— {identity.firstName}</p>
            </div>

            <div className="postcard-address">
              <span className="postage" aria-hidden="true">
                <span>{identity.monogram}</span>
              </span>

              <p className="postcard-to">to: you</p>
              <a href={`mailto:${contact.email}`} className="postcard-email">
                {contact.email}
              </a>
              <div className="postcard-actions">
                <CopyEmailButton email={contact.email} />
                {contact.whatsapp ? (
                  <a
                    href={contact.whatsapp}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="pen-link"
                  >
                    WhatsApp ↗
                  </a>
                ) : null}
              </div>
            </div>
          </div>

          <ul className="socials" data-reveal>
            {contact.links.map((link, index) => (
              <li key={link.label} style={{ "--i": index } as React.CSSProperties}>
                <a href={link.href} target="_blank" rel="noreferrer noopener" className="pen-link">
                  {link.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const { identity, contact } = portfolio;
  return (
    <footer className="footer">
      <div className="wrap">
        {/* The viewBox is fitted around the word, and textLength pins its width to
            the font's natural width, so it shows in full even in a fallback font. */}
        <svg
          className="signature"
          viewBox="140 10 720 350"
          role="img"
          aria-label={`Signed, ${identity.firstName}`}
          data-reveal
        >
          <text
            x="500"
            y="250"
            textAnchor="middle"
            textLength="660"
            lengthAdjust="spacingAndGlyphs"
          >
            {identity.firstName}
          </text>
        </svg>

        <div className="footer-row">
          <p>
            © {new Date().getFullYear()} {identity.name}
          </p>
          <p>
            {contact.footer.note} · {contact.footer.stack}
          </p>
          <button type="button" onClick={scrollToTop} className="pen-link footer-top">
            back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
