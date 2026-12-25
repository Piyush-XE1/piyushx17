import { useRef } from "react";

import { portfolio, type Project } from "@/data/portfolio";
import { useLiveArt } from "@/lib/motion";
import { Doodle, Note, Title } from "./Ink";
import { Camera } from "./Sketches";

/** Resting tilt of each print, in degrees: scattered, never in a grid. */
const TILTS = [-2.2, 1.6, 1.1, -1.4, -0.8, 2];
/** How many stack items fit on the print before it becomes "+n". */
const STACK_SHOWN = 3;

function Polaroid({ project, index }: { project: Project; index: number }) {
  const live = project.stage?.toLowerCase().startsWith("live");
  const extra = project.stack.length - STACK_SHOWN;

  return (
    <article
      className="polaroid"
      data-reveal
      data-tilt
      aria-labelledby={`project-${index}`}
      style={{ "--r": `${TILTS[index % TILTS.length]}deg` } as React.CSSProperties}
    >
      <span className="tape" aria-hidden="true" />
      <div className="polaroid-photo">
        <img
          src={project.image}
          srcSet={
            project.imageSmall ? `${project.imageSmall} 720w, ${project.image} 1200w` : undefined
          }
          sizes="(min-width: 80rem) 48rem, (min-width: 48rem) 45vw, 90vw"
          data-art={project.image.endsWith(".svg") ? "" : undefined}
          alt={project.imageAlt}
          width={1200}
          height={750}
          loading="lazy"
          decoding="async"
        />
        {project.stage ? (
          <span className={live ? "stamp is-live" : "stamp"}>{project.stage}</span>
        ) : null}
      </div>

      <div className="polaroid-caption">
        <h3 id={`project-${index}`} className="polaroid-title">
          {project.title}
          <span className="polaroid-year">'{project.year.slice(-2)}</span>
        </h3>
        <p className="polaroid-desc">{project.description}</p>
        <p className="polaroid-stack">
          <span className="sr-only">Built with: </span>
          {project.stack.slice(0, STACK_SHOWN).join(" · ")}
          {extra > 0 ? (
            <span title={project.stack.slice(STACK_SHOWN).join(", ")}> · +{extra}</span>
          ) : null}
        </p>
        <div className="polaroid-links">
          {project.link ? (
            <a href={project.link} target="_blank" rel="noreferrer noopener" className="pen-link">
              visit<span className="sr-only"> {project.title}</span> ↗
            </a>
          ) : null}
          {project.repository ? (
            <a
              href={project.repository}
              target="_blank"
              rel="noreferrer noopener"
              className="pen-link"
            >
              code<span className="sr-only"> for {project.title}</span> ↗
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function Work() {
  const { work } = portfolio;
  const boardRef = useRef<HTMLDivElement>(null);
  useLiveArt(boardRef);

  return (
    <section id="work" aria-labelledby="work-heading" className="section work">
      <div className="wrap">
        <div className="section-head">
          <div>
            <Note>
              {work.intro}
              <Doodle kind="arrow" className="note-arrow" />
            </Note>
            <Title id="work-heading" text={work.heading} />
          </div>
          <Camera />
        </div>

        <div ref={boardRef} className="board">
          {work.projects.map((project, index) => (
            <Polaroid key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
