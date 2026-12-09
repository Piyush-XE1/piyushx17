import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { portfolio, type Project } from "@/data/portfolio";
import {
  DUR,
  bootGsap,
  lockScroll,
  prefersReducedMotion,
  useMotionTier,
  useReveals,
  useTilt,
} from "@/lib/motion";
import { ArrowIcon } from "./ArrowIcon";
import { KineticHeading } from "./KineticHeading";
import { SectionHead } from "./SectionHead";

/**
 * Splits a concatenated product name at its camelCase seam, so long single-word
 * titles break where a reader expects — "CampusConnect" becomes "Campus" +
 * "Connect" — instead of anywhere the line box happens to run out of room,
 * which is what produced "CAMPUSCONN / ECT".
 */
function titleWithBreakPoints(title: string) {
  // Only a lowercase→uppercase seam counts, so acronyms such as "OS" in
  // "SkillSync OS" or "UP" in "FrameUP" are never split between letters.
  const parts = title.split(/(?<=[a-z])(?=[A-Z])/).filter(Boolean);
  return parts.length > 1 ? parts : [title];
}

function ProjectFrame({
  project,
  index,
  eager = false,
}: {
  project: Project;
  index: string;
  eager?: boolean;
}) {
  const artworkMark = project.art === "02" ? "✳" : "";
  const titleParts = titleWithBreakPoints(project.title);

  return (
    <span
      className={`project-image project-art project-art-${project.art}`}
      role="img"
      aria-label={`${project.title} editorial artwork${project.imageAlt ? ` featuring ${project.imageAlt}` : ""}`}
    >
      {project.image ? (
        <img
          src={project.image}
          alt=""
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="project-art-image"
        />
      ) : null}
      <span className="project-art-content" aria-hidden="true">
        <span className="project-art-overline">
          {index} / {project.year}
        </span>
        {artworkMark ? <span className="project-art-mark">{artworkMark}</span> : null}
        <span className="project-art-title">
          {titleParts.map((part, partIndex) => (
            <span key={`${part}-${partIndex}`}>
              {part}
              {partIndex < titleParts.length - 1 ? <wbr /> : null}
            </span>
          ))}
        </span>
        {project.stage ? <span className="project-art-stage">{project.stage}</span> : null}
      </span>
    </span>
  );
}

/** Flat typographic artwork remains keyboard-accessible and opens project details. */
function ProjectMediaButton({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: string;
  onOpen: () => void;
}) {
  const tier = useMotionTier();
  const tiltRef = useTilt<HTMLButtonElement>(tier === "full", 3.5);

  return (
    <button
      ref={tiltRef}
      type="button"
      onClick={onOpen}
      aria-label={`Open details for ${project.title}`}
      aria-haspopup="dialog"
      className="project-media-button"
      data-cursor="View"
    >
      <ProjectFrame project={project} index={index} />
      <span className="project-media-action" aria-hidden="true">
        View case <ArrowIcon />
      </span>
    </button>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="arrow-link project-link"
      data-cursor="Open"
    >
      <span>{children}</span>
      <ArrowIcon />
    </a>
  );
}

function ProjectDetail({
  project,
  index,
  onClose,
}: {
  project: Project;
  index: string;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    lockScroll(true);
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button, [tabindex]:not([tabindex='-1'])",
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);

    let tween: gsap.core.Tween | null = null;
    if (bootGsap() && !prefersReducedMotion()) {
      tween = gsap.fromTo(
        panelRef.current,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: DUR.base, ease: "px" },
      );
    }

    return () => {
      window.removeEventListener("keydown", onKey);
      tween?.kill();
      lockScroll(false);
      previous?.focus();
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      aria-describedby="project-detail-description"
      data-lenis-prevent
      className="project-dialog"
    >
      <div ref={panelRef} className="project-dialog-panel">
        <div className="project-dialog-bar">
          <p className="meta text-paper">
            Project {index} / {String(portfolio.work.projects.length).padStart(2, "0")}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="nav-link project-dialog-close"
            data-cursor="Close"
          >
            Close <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="project-dialog-grid">
          <div className="project-dialog-visual">
            <ProjectFrame project={project} index={index} eager />
          </div>

          <div className="project-dialog-copy">
            <p className="section-kicker">
              {project.year} / {project.stage ?? "Case study"}
            </p>
            <h2 id="project-detail-title" className="project-dialog-title">
              {project.title}
            </h2>
            <p id="project-detail-description" className="body-copy project-dialog-description">
              {project.description}
            </p>

            <div className="project-dialog-stack">
              <p className="meta">Selected stack</p>
              <ul>
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="project-dialog-links">
              {project.link ? (
                <ExternalLink href={project.link}>Visit live project</ExternalLink>
              ) : null}
              {project.repository ? (
                <ExternalLink href={project.repository}>View repository</ExternalLink>
              ) : null}
              {!project.link ? (
                <span className="project-unavailable">Live project not available</span>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openProject, setOpenProject] = useState<{ project: Project; index: string } | null>(null);

  useReveals(sectionRef);

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="section-pad work-section"
    >
      <div className="frame">
        <SectionHead
          label={portfolio.work.label}
          note={portfolio.work.note}
          className="section-head-space"
        />

        <div className="work-heading-row">
          <KineticHeading
            id="work-heading"
            text={portfolio.work.heading}
            className="section-title max-w-[11ch]"
          />
          <p className="work-heading-note body-copy" data-rv="fade">
            {portfolio.work.intro}
          </p>
        </div>

        <div className="project-list">
          {portfolio.work.projects.map((project, position) => {
            const index = String(position + 1).padStart(2, "0");
            return (
              <article
                key={project.art}
                className={position % 2 ? "project-case is-reversed" : "project-case"}
              >
                <div className="project-media" data-rv="image">
                  <ProjectMediaButton
                    project={project}
                    index={index}
                    onOpen={() => setOpenProject({ project, index })}
                  />
                </div>

                <div className="project-copy" data-rv="stagger">
                  <div className="project-meta" data-rv-item>
                    <span>{index}</span>
                    <span>{project.year}</span>
                  </div>

                  {project.stage ? (
                    <p className="project-stage" data-rv-item>
                      {project.stage}
                    </p>
                  ) : null}

                  <h3 className="project-title" data-rv-item>
                    {project.title}
                  </h3>
                  <p className="body-copy project-description" data-rv-item>
                    {project.description}
                  </p>

                  <ul
                    className="project-stack"
                    aria-label={`${project.title} technology stack`}
                    data-rv-item
                  >
                    {project.stack.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="project-links" data-rv-item>
                    {project.link ? (
                      <ExternalLink href={project.link}>Live project</ExternalLink>
                    ) : (
                      <span className="project-unavailable">Live link not available</span>
                    )}
                    {project.repository ? (
                      <ExternalLink href={project.repository}>GitHub repository</ExternalLink>
                    ) : (
                      <span className="project-unavailable">Repository not available</span>
                    )}
                    <button
                      type="button"
                      onClick={() => setOpenProject({ project, index })}
                      aria-haspopup="dialog"
                      className="arrow-link project-link project-detail-trigger"
                      data-cursor="View"
                    >
                      <span>Project details</span>
                      <ArrowIcon />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {openProject ? (
        <ProjectDetail
          project={openProject.project}
          index={openProject.index}
          onClose={() => setOpenProject(null)}
        />
      ) : null}
    </section>
  );
}
