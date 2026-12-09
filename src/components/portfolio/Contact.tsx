import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { portfolio } from "@/data/portfolio";
import {
  bootGsap,
  prefersReducedMotion,
  scrollToTop,
  useMagnetic,
  useMotionTier,
  useReveals,
} from "@/lib/motion";
import { ArrowIcon } from "./ArrowIcon";
import { SectionHead } from "./SectionHead";

const SCRAP_COLOURS = ["#d8ff43", "#f05236", "#2554d7", "#f5f2eb"];

/** A handful of paper scraps thrown up from a point, then dropped. */
function paperBurst(origin: HTMLElement | null) {
  if (!origin || prefersReducedMotion() || !bootGsap()) return;
  const rect = origin.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  for (let index = 0; index < 22; index++) {
    const scrap = document.createElement("span");
    scrap.className = "paper-scrap";
    scrap.style.left = `${x}px`;
    scrap.style.top = `${y}px`;
    scrap.style.width = `${gsap.utils.random(6, 14)}px`;
    scrap.style.height = `${gsap.utils.random(4, 9)}px`;
    scrap.style.background = SCRAP_COLOURS[index % SCRAP_COLOURS.length];
    document.body.appendChild(scrap);

    // thrown upward in a fan, then gravity takes over
    const angle = gsap.utils.random(-Math.PI * 0.92, -Math.PI * 0.08);
    const speed = gsap.utils.random(90, 230);
    gsap
      .timeline({ onComplete: () => scrap.remove() })
      .to(scrap, { x: Math.cos(angle) * speed, duration: 1.15, ease: "power2.out" }, 0)
      .to(scrap, { y: Math.sin(angle) * speed, duration: 0.42, ease: "power2.out" }, 0)
      .to(scrap, { y: `+=${gsap.utils.random(160, 280)}`, duration: 0.8, ease: "power2.in" }, 0.42)
      .to(scrap, { rotation: gsap.utils.random(-540, 540), duration: 1.2, ease: "none" }, 0)
      .to(scrap, { opacity: 0, duration: 0.3 }, 0.92);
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
        data-cursor="Copy"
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
  const sectionRef = useRef<HTMLElement>(null);
  const tier = useMotionTier();
  const primaryLinkRef = useMagnetic<HTMLAnchorElement>(tier === "full", 10);
  const { contact } = portfolio;
  const primaryLink = contact.links[0];

  useReveals(sectionRef);

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="contact-section"
    >
      <div className="frame contact-inner">
        <SectionHead label={contact.label} note={contact.note} className="section-head-space" />

        <p className="contact-eyebrow" data-rv="fade">
          <span className="status-dot" aria-hidden="true" />
          {contact.eyebrow}
        </p>

        <h2 id="contact-heading" className="contact-title" data-rv="mask">
          <span className="rv-inner">
            <span>{contact.headline.lead}</span>{" "}
            <span className="contact-title-serif">{contact.headline.emphasis}</span>
          </span>
        </h2>

        <div className="contact-lower">
          <p className="contact-body" data-rv="fade">
            {contact.body}
          </p>

          <div className="contact-actions" data-rv="stagger">
            <div className="contact-actions-row">
              {contact.email ? (
                <a
                  href={`mailto:${contact.email}`}
                  className="contact-primary-link is-email"
                  data-cursor="Email"
                  data-rv-item
                >
                  <span>{contact.email}</span>
                  <ArrowIcon />
                </a>
              ) : null}

              {contact.email ? (
                <span data-rv-item>
                  <CopyEmailButton email={contact.email} />
                </span>
              ) : primaryLink ? (
                <a
                  ref={primaryLinkRef}
                  href={primaryLink.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="contact-primary-link"
                  data-cursor="Open"
                  data-rv-item
                >
                  <span>Continue on GitHub</span>
                  <ArrowIcon />
                </a>
              ) : null}

              {contact.whatsapp ? (
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="contact-whatsapp-link"
                  data-cursor="Chat"
                  data-rv-item
                >
                  WhatsApp
                  <span className="tabular-nums">{contact.phone}</span>
                </a>
              ) : null}
            </div>

            {!contact.email ? (
              <p className="contact-email-note" data-rv-item>
                <span>Email</span>
                <span>Not published yet</span>
              </p>
            ) : null}

            <ul className="contact-socials" data-rv-item>
              {contact.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="contact-social-link"
                    data-cursor="Open"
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

export function SiteFooter() {
  const tier = useMotionTier();
  const topRef = useMagnetic<HTMLButtonElement>(tier === "full", 7);

  return (
    <footer className="site-footer">
      <div className="frame site-footer-inner">
        <p>
          © {new Date().getFullYear()} {portfolio.identity.name}
        </p>
        <p>
          {portfolio.contact.footer.note} · {portfolio.contact.footer.stack}
        </p>
        <button ref={topRef} type="button" onClick={scrollToTop} data-cursor="Top">
          Back to top <ArrowIcon direction="up" />
        </button>
      </div>
    </footer>
  );
}
