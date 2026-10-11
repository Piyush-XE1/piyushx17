import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

import { portfolio, type Project } from "@/data/portfolio";
import {
  DUR,
  bootGsap,
  lockScroll,
  prefersReducedMotion,
  useFinePointer,
  useReveals,
} from "@/lib/motion";
import { useMediaQuery } from "@/hooks/use-media";
import { SectionHead } from "./SectionHead";
import { PlaceholderNote } from "./PlaceholderNote";

/* ---------------------------------------------------------------------------
 *  WORK — a numbered index, not a card grid.
 *  Rows shift on hover and a preview follows the cursor (lerped, desktop only).
 *  Click opens a full-width detail view on desktop; on touch the row opens as
 *  an accordion instead.
 * -------------------------------------------------------------------------*/

function ProjectFrame({
  project,
  className = "",
  eager = false,
}: {
  project: Project;
  className?: string;
  eager?: boolean;
}) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt || project.title}
        width={1600}
        height={1000}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={`w-full border border-hair object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex aspect-4/3 w-full items-center justify-center border border-hair bg-paper/2 ${className}`}
    >
      <span className="meta px-4 text-center">
        [REPLACE IMAGE]
        <span className="sr-only"> for {project.title}</span>
      </span>
    </div>
  );
}

function ProjectDetail({ project, onClose }: { project: Project; onClose: () => void }) {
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
      // keep focus inside the dialog (aria-modal is a promise, not a behaviour)
      if (event.key === "Tab") {
        const panel = panelRef.current;
        if (!panel) return;
        const focusable = panel.querySelectorAll<HTMLElement>(
          "a[href], button, [tabindex]:not([tabindex='-1'])",
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);

    let tween: gsap.core.Tween | null = null;
    if (bootGsap() && !prefersReducedMotion()) {
      tween = gsap.fromTo(
        panelRef.current,
        { yPercent: 3, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: DUR.base, ease: "px" },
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
      data-lenis-prevent
      className="fixed inset-0 z-80 overflow-y-auto overscroll-contain bg-ink"
    >
      <div ref={panelRef} className="frame py-6 md:py-10">
        <div className="flex items-center justify-between gap-6">
          <p className="meta text-muted">
            {portfolio.work.label} — {project.index} /{" "}
            {String(portfolio.work.projects.length).padStart(2, "0")}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            data-cursor="Close"
            className="meta-12 text-paper transition-colors duration-500 hover:text-signal"
          >
            Close ✕
          </button>
        </div>

        <div className="mt-6 rule" />

        <h2 id="project-detail-title" className="dsp dsp-1 mt-12 max-w-[20ch] md:mt-16">
          {project.title}
        </h2>

        <div className="mt-10 md:mt-14">
          <ProjectFrame project={project} eager className="max-h-[70svh] object-cover" />
        </div>

        <div className="mt-12 grid grid-cols-12 gap-x-gutter gap-y-10 pb-16 md:mt-16">
          <div className="col-span-12 md:col-span-6 lg:col-span-5">
            <p className="meta">About</p>
            <p className="body-copy mt-4 max-w-[46ch] text-paper">{project.description}</p>
          </div>

          <div className="col-span-12 md:col-span-3 lg:col-span-3">
            <p className="meta">Stack</p>
            <ul className="mt-4 flex flex-col gap-1">
              {project.stack.map((item) => (
                <li key={item} className="meta-12 text-paper">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 md:col-span-3 lg:col-span-4">
            <p className="meta">Link</p>
            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer noopener"
                className="ulink meta-12 mt-4 inline-block text-paper"
              >
                {project.link.replace(/^https?:\/\//, "")}
              </a>
            ) : (
              <p className="meta mt-4">[REPLACE] — add a live URL in src/data/portfolio.ts</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const finePointer = useFinePointer();
  const desktop = useMediaQuery("(min-width: 768px)");
  const expandedLayout = finePointer && desktop;

  const [hovered, setHovered] = useState<number | null>(null);
  const [openIndex, setOpenIndex] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  useReveals(sectionRef);

  const projects = portfolio.work.projects;
  const previewProject = hovered !== null ? projects[hovered] : null;

  /* preview follows the cursor with lerp smoothing — one rAF, one transform */
  useEffect(() => {
    const preview = previewRef.current;
    const list = listRef.current;
    if (!preview || !list || !expandedLayout) return;
    if (prefersReducedMotion()) return;

    const target = { x: 0, y: 0 };
    const position = { x: 0, y: 0, placed: false };
    let raf = 0;
    let running = false;

    const tick = () => {
      position.x += (target.x - position.x) * 0.12;
      position.y += (target.y - position.y) * 0.12;
      preview.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      const width = 300;
      const height = 225;
      const x = event.clientX + 48;
      const y = event.clientY - height / 2;
      target.x = Math.min(Math.max(x, 16), window.innerWidth - width - 16);
      target.y = Math.min(Math.max(y, 16), window.innerHeight - height - 16);
      if (!position.placed) {
        position.x = target.x;
        position.y = target.y;
        position.placed = true;
      }
    };

    list.addEventListener("pointermove", onMove, { passive: true });
    start();

    return () => {
      list.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
      running = false;
    };
  }, [expandedLayout]);

  const toggleRow = (project: Project) => {
    if (expandedLayout) {
      setOpenIndex(project.index);
      setHovered(null);
      return;
    }
    setExpanded((current) => (current === project.index ? null : project.index));
  };

  return (
    <section id="work" ref={sectionRef} aria-labelledby="work-heading" className="py-rhythm">
      <div className="frame">
        <SectionHead
          label={portfolio.work.label}
          note={portfolio.work.note}
          className="mb-14 md:mb-20"
        />
        <h2 id="work-heading" className="sr-only">
          Work
        </h2>

        <ul ref={listRef} className="flex flex-col">
          {projects.map((project, index) => {
            const isExpanded = expanded === project.index;
            const panelId = `project-panel-${project.index}`;
            return (
              <li key={project.index} className="border-t border-hair last:border-b">
                <button
                  type="button"
                  onClick={() => toggleRow(project)}
                  onPointerEnter={() => expandedLayout && setHovered(index)}
                  onPointerLeave={() => expandedLayout && setHovered(null)}
                  onFocus={() => expandedLayout && setHovered(index)}
                  onBlur={() => expandedLayout && setHovered(null)}
                  data-cursor={expandedLayout ? "View" : "Open"}
                  aria-expanded={expandedLayout ? undefined : isExpanded}
                  aria-haspopup={expandedLayout ? "dialog" : undefined}
                  aria-controls={expandedLayout ? undefined : panelId}
                  className="work-row block w-full py-6 text-left md:py-8"
                >
                  <span className="work-row-inner grid grid-cols-12 items-baseline gap-x-gutter gap-y-2">
                    <span className="meta col-span-2 md:col-span-1">{project.index}</span>
                    <span className="work-title dsp-2 col-span-10 md:col-span-6">
                      {project.title}
                    </span>
                    <span className="col-span-10 col-start-3 hidden flex-wrap gap-x-4 gap-y-1 md:col-span-3 md:col-start-auto md:flex">
                      {project.stack.map((tag) => (
                        <span key={tag} className="work-tag meta opacity-70">
                          {tag}
                        </span>
                      ))}
                    </span>
                    <span className="meta col-span-10 col-start-3 md:col-span-2 md:col-start-auto md:text-right">
                      {project.year}
                    </span>
                  </span>
                </button>

                <div id={panelId} className="acc-panel" data-open={!expandedLayout && isExpanded}>
                  <div>
                    <div className="grid grid-cols-12 gap-x-gutter gap-y-6 pb-10">
                      <div className="col-span-12 md:col-span-5">
                        <ProjectFrame project={project} />
                      </div>
                      <div className="col-span-12 md:col-span-7">
                        <p className="body-copy max-w-[46ch] text-paper">{project.description}</p>
                        <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1">
                          {project.stack.map((tag) => (
                            <li key={tag} className="meta">
                              {tag}
                            </li>
                          ))}
                        </ul>
                        {project.link ? (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="ulink meta-12 mt-6 inline-block text-paper"
                          >
                            Open project
                          </a>
                        ) : (
                          <p className="meta mt-6">[REPLACE] add a live URL</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <PlaceholderNote>
          Replace both projects — title, description, stack, image and link.
        </PlaceholderNote>
      </div>

      {expandedLayout ? (
        <div
          ref={previewRef}
          className="work-preview"
          data-visible={previewProject ? "true" : "false"}
          aria-hidden="true"
        >
          {previewProject ? (
            <div className="bg-ink p-2">
              <ProjectFrame project={previewProject} />
              <p className="meta mt-2 text-paper">{previewProject.title}</p>
            </div>
          ) : null}
        </div>
      ) : null}

      {openIndex ? (
        <ProjectDetail
          project={projects.find((project) => project.index === openIndex) ?? projects[0]}
          onClose={() => setOpenIndex(null)}
        />
      ) : null}
    </section>
  );
}
