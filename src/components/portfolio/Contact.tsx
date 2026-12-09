import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { portfolio } from "@/data/portfolio";
import { usePointerStretch } from "@/lib/kinetic";
import { bootGsap, prefersReducedMotion, scrollToTop, useMotionTier } from "@/lib/motion";
import { HandTag, Letters } from "./Riso";

const SCRAP_COLOURS = ["#ff48b0", "#0078bf", "#1d1b19", "#f2ede1"];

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
  const { contact } = portfolio;
  const titleRef = useRef<HTMLHeadingElement>(null);
  const tier = useMotionTier();

  usePointerStretch(titleRef, { base: 100, amp: 90, weight: 800, weightAmp: 100, radius: 0.28 });

  useEffect(() => {
    const title = titleRef.current;
    if (!title || tier === "reduced" || prefersReducedMotion() || !bootGsap()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        title.querySelectorAll(".kl"),
        { yPercent: 90, opacity: 0, "--w": 30 },
        {
          yPercent: 0,
          opacity: 1,
          "--w": 100,
          duration: 0.9,
          stagger: 0.035,
          ease: "px",
          scrollTrigger: { trigger: title, start: "top 80%", once: true },
        },
      );
    }, title);
    return () => ctx.revert();
  }, [tier]);

  return (
    <section id="contact" aria-labelledby="contact-heading" className="contact">
      <div className="wrap">
        <HandTag>{contact.note}</HandTag>

        <h2 id="contact-heading" ref={titleRef} className="contact-title">
          <span className="sr-only">
            {contact.headline.lead} {contact.headline.emphasis}
          </span>
          <span className="contact-line">
            <Letters text={contact.headline.lead} />
          </span>
          <span className="contact-line contact-line-em">
            <Letters text={contact.headline.emphasis} />
          </span>
        </h2>

        <div className="contact-grid">
          <p className="contact-body" data-reveal>
            {contact.body}
          </p>

          <div className="contact-actions" data-reveal>
            <a href={`mailto:${contact.email}`} className="contact-email">
              {contact.email}
            </a>
            <div className="contact-row">
              <CopyEmailButton email={contact.email} />
              {contact.whatsapp ? (
                <a
                  href={contact.whatsapp}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="contact-whatsapp squiggle"
                >
                  WhatsApp <span className="tabular-nums">{contact.phone}</span>
                </a>
              ) : null}
            </div>
            <ul className="contact-socials">
              {contact.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer noopener" className="social">
                    {link.label}
                    <span aria-hidden="true">↗</span>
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
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>
          © {new Date().getFullYear()} {portfolio.identity.name}
        </p>
        <p>
          {portfolio.contact.footer.note} · {portfolio.contact.footer.stack}
        </p>
        <button type="button" onClick={scrollToTop} className="footer-top">
          Back to top <span aria-hidden="true">↑</span>
        </button>
      </div>
      <p className="footer-name" aria-hidden="true">
        {portfolio.identity.firstName}
      </p>
    </footer>
  );
}
