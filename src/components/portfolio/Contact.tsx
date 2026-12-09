import { useRef } from "react";

import { portfolio } from "@/data/portfolio";
import { scrollToTop, useMagnetic, useMotionTier, useReveals } from "@/lib/motion";
import { ArrowIcon } from "./ArrowIcon";
import { SectionHead } from "./SectionHead";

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
