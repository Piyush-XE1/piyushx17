import { ArrowUpRight, Mail } from "lucide-react";
import { useEditor } from "./EditorContext";
import { AddButton, EditableImage, EditableText, ItemControls } from "./Editable";
import { Reveal, SectionShell } from "./Section";
import { newId } from "@/lib/content-types";

export function HeroSection() {
  const { content, editing } = useEditor();
  const hero = content.hero;

  return (
    <header className="relative flex min-h-[100svh] flex-col justify-center px-6 py-24">
      <div className="mx-auto w-full max-w-5xl">
        <Reveal>
          <EditableText
            path={["hero", "eyebrow"]}
            value={hero.eyebrow}
            as="p"
            className="font-body text-[0.7rem] tracking-[0.45em] text-primary/80 uppercase"
          />
        </Reveal>

        <Reveal delay={120}>
          <h1 className="mt-6 text-6xl leading-[0.9] tracking-tight md:text-8xl">
            <EditableText path={["hero", "name"]} value={hero.name} as="span" className="block" />
            <EditableText
              path={["hero", "title"]}
              value={hero.title}
              as="span"
              multiline
              className="mt-3 block text-2xl leading-tight text-muted-foreground italic md:text-4xl"
            />
          </h1>
        </Reveal>

        <Reveal delay={240}>
          <div className="gold-rule mt-10 max-w-xs" />
          <EditableText
            path={["hero", "subtitle"]}
            value={hero.subtitle}
            as="p"
            multiline
            className="mt-6 max-w-xl font-body text-base leading-relaxed text-muted-foreground"
          />
        </Reveal>

        <Reveal delay={360}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={hero.ctaHref || "#projects"}
              className="group inline-flex items-center gap-3 border border-primary/50 px-7 py-3 font-body text-xs tracking-[0.25em] text-primary uppercase transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
            >
              {editing ? (
                <EditableText
                  path={["hero", "ctaLabel"]}
                  value={hero.ctaLabel}
                  className="w-40 text-xs"
                />
              ) : (
                hero.ctaLabel
              )}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            {editing && (
              <EditableText
                path={["hero", "ctaHref"]}
                value={hero.ctaHref}
                className="w-52 font-body text-xs"
              />
            )}
          </div>
        </Reveal>
      </div>

      <div className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 font-body text-[0.6rem] tracking-[0.45em] text-muted-foreground/60 uppercase">
        Scroll
      </div>
    </header>
  );
}

export function AboutSection() {
  const { content } = useEditor();
  const about = content.about;

  return (
    <SectionShell
      id="about"
      index="01"
      heading={<EditableText path={["about", "heading"]} value={about.heading} />}
    >
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-start">
        <Reveal>
          <EditableText
            path={["about", "body"]}
            value={about.body}
            multiline
            as="p"
            className="font-body text-lg leading-relaxed text-foreground/85"
          />
        </Reveal>
        <Reveal delay={150}>
          <EditableImage
            path={["about", "imageUrl"]}
            value={about.imageUrl}
            alt="Portrait"
            className="glass-panel aspect-[4/5] w-full rounded-sm"
          />
        </Reveal>
      </div>
    </SectionShell>
  );
}

export function ProjectsSection() {
  const { content, update, editing } = useEditor();
  const projects = content.projects;

  return (
    <SectionShell
      id="projects"
      index="02"
      heading={<EditableText path={["projects", "heading"]} value={projects.heading} />}
    >
      <div className="grid gap-8 md:grid-cols-2">
        {projects.items.map((project, i) => (
          <Reveal key={project.id} delay={i * 120}>
            <article className="glass-panel group relative h-full rounded-sm p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-gold)]">
              <ItemControls
                onRemove={() =>
                  update(
                    ["projects", "items"],
                    projects.items.filter((p) => p.id !== project.id),
                  )
                }
              />
              <EditableImage
                path={["projects", "items", i, "imageUrl"]}
                value={project.imageUrl}
                alt={project.title}
                className="mb-6 aspect-video w-full rounded-sm border border-primary/10"
              />
              <EditableText
                path={["projects", "items", i, "title"]}
                value={project.title}
                as="h3"
                className="text-3xl"
              />
              <EditableText
                path={["projects", "items", i, "description"]}
                value={project.description}
                multiline
                as="p"
                className="mt-3 font-body text-sm leading-relaxed text-muted-foreground"
              />

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag, ti) => (
                  <span
                    key={ti}
                    className="border border-primary/25 px-3 py-1 font-body text-[0.65rem] tracking-[0.2em] text-primary/80 uppercase"
                  >
                    {editing ? (
                      <EditableText
                        path={["projects", "items", i, "tags", ti]}
                        value={tag}
                        className="w-24 text-[0.65rem]"
                      />
                    ) : (
                      tag
                    )}
                  </span>
                ))}
                {editing && (
                  <button
                    type="button"
                    onClick={() =>
                      update(["projects", "items", i, "tags"], [...project.tags, "New tag"])
                    }
                    className="border border-dashed border-primary/40 px-3 py-1 font-body text-[0.65rem] tracking-[0.2em] text-primary uppercase"
                  >
                    + tag
                  </button>
                )}
                {editing && project.tags.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      update(["projects", "items", i, "tags"], project.tags.slice(0, -1))
                    }
                    className="border border-dashed border-destructive/40 px-3 py-1 font-body text-[0.65rem] tracking-[0.2em] text-destructive uppercase"
                  >
                    - tag
                  </button>
                )}
              </div>

              {editing ? (
                <EditableText
                  path={["projects", "items", i, "link"]}
                  value={project.link}
                  className="mt-5 font-body text-xs"
                />
              ) : (
                project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 font-body text-xs tracking-[0.25em] text-primary uppercase"
                  >
                    Visit <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )
              )}
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-8">
        <AddButton
          label="Add project"
          onClick={() =>
            update(
              ["projects", "items"],
              [
                ...projects.items,
                {
                  id: newId("p"),
                  title: "New project",
                  description: "What it does and why it matters.",
                  tags: ["Tag"],
                  link: "",
                  imageUrl: "",
                },
              ],
            )
          }
        />
      </div>
    </SectionShell>
  );
}

export function AchievementsSection() {
  const { content, update } = useEditor();
  const achievements = content.achievements;

  return (
    <SectionShell
      id="achievements"
      index="03"
      heading={<EditableText path={["achievements", "heading"]} value={achievements.heading} />}
    >
      <div className="relative border-l border-primary/20 pl-8">
        {achievements.items.map((item, i) => (
          <Reveal key={item.id} delay={i * 100}>
            <div className="relative pb-12">
              <span className="absolute top-2 -left-[2.15rem] h-2 w-2 rotate-45 bg-primary" />
              <ItemControls
                className="top-0 right-0"
                onRemove={() =>
                  update(
                    ["achievements", "items"],
                    achievements.items.filter((a) => a.id !== item.id),
                  )
                }
              />
              <EditableText
                path={["achievements", "items", i, "year"]}
                value={item.year}
                as="span"
                className="font-body text-[0.65rem] tracking-[0.4em] text-primary/70 uppercase"
              />
              <EditableText
                path={["achievements", "items", i, "title"]}
                value={item.title}
                as="h3"
                className="mt-2 text-2xl md:text-3xl"
              />
              <EditableText
                path={["achievements", "items", i, "description"]}
                value={item.description}
                multiline
                as="p"
                className="mt-2 max-w-2xl font-body text-sm leading-relaxed text-muted-foreground"
              />
            </div>
          </Reveal>
        ))}
        <AddButton
          label="Add milestone"
          onClick={() =>
            update(
              ["achievements", "items"],
              [
                ...achievements.items,
                {
                  id: newId("a"),
                  year: "2026",
                  title: "New milestone",
                  description: "What you accomplished.",
                },
              ],
            )
          }
        />
      </div>
    </SectionShell>
  );
}

export function SkillsSection() {
  const { content, update, editing } = useEditor();
  const skills = content.skills;

  return (
    <SectionShell
      id="skills"
      index="04"
      heading={<EditableText path={["skills", "heading"]} value={skills.heading} />}
    >
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {skills.groups.map((group, gi) => (
          <Reveal key={group.id} delay={gi * 100}>
            <div className="glass-panel relative h-full rounded-sm p-6">
              <ItemControls
                onRemove={() =>
                  update(
                    ["skills", "groups"],
                    skills.groups.filter((g) => g.id !== group.id),
                  )
                }
              />
              <EditableText
                path={["skills", "groups", gi, "label"]}
                value={group.label}
                as="h3"
                className="text-xl text-primary"
              />
              <div className="gold-rule my-4" />
              <ul className="space-y-2">
                {group.items.map((item, ii) => (
                  <li key={ii} className="font-body text-sm text-foreground/85">
                    {editing ? (
                      <EditableText
                        path={["skills", "groups", gi, "items", ii]}
                        value={item}
                        className="text-sm"
                      />
                    ) : (
                      item
                    )}
                  </li>
                ))}
              </ul>
              {editing && (
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      update(["skills", "groups", gi, "items"], [...group.items, "New skill"])
                    }
                    className="border border-dashed border-primary/40 px-3 py-1 font-body text-[0.65rem] tracking-[0.2em] text-primary uppercase"
                  >
                    + skill
                  </button>
                  {group.items.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        update(["skills", "groups", gi, "items"], group.items.slice(0, -1))
                      }
                      className="border border-dashed border-destructive/40 px-3 py-1 font-body text-[0.65rem] tracking-[0.2em] text-destructive uppercase"
                    >
                      - skill
                    </button>
                  )}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-8">
        <AddButton
          label="Add skill group"
          onClick={() =>
            update(
              ["skills", "groups"],
              [...skills.groups, { id: newId("s"), label: "New group", items: ["Skill"] }],
            )
          }
        />
      </div>
    </SectionShell>
  );
}

export function ContactSection() {
  const { content, update, editing } = useEditor();
  const contact = content.contact;

  return (
    <SectionShell
      id="contact"
      index="05"
      heading={<EditableText path={["contact", "heading"]} value={contact.heading} />}
    >
      <Reveal>
        <EditableText
          path={["contact", "body"]}
          value={contact.body}
          multiline
          as="p"
          className="max-w-xl font-body text-lg leading-relaxed text-muted-foreground"
        />
      </Reveal>

      <Reveal delay={120}>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          {editing ? (
            <EditableText
              path={["contact", "email"]}
              value={contact.email}
              className="w-72 font-body"
            />
          ) : (
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-3 text-2xl text-primary transition hover:text-gold-soft md:text-4xl"
            >
              <Mail className="h-6 w-6" />
              {contact.email}
            </a>
          )}
        </div>
      </Reveal>

      <Reveal delay={200}>
        <div className="mt-10 flex flex-wrap gap-3">
          {contact.links.map((link, li) => (
            <div key={link.id} className="relative">
              {editing ? (
                <div className="glass-panel flex flex-col gap-2 rounded-sm p-3">
                  <EditableText
                    path={["contact", "links", li, "label"]}
                    value={link.label}
                    className="w-44 font-body text-sm"
                  />
                  <EditableText
                    path={["contact", "links", li, "href"]}
                    value={link.href}
                    className="w-44 font-body text-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      update(
                        ["contact", "links"],
                        contact.links.filter((l) => l.id !== link.id),
                      )
                    }
                    className="font-body text-[0.65rem] tracking-[0.2em] text-destructive uppercase"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-primary/30 px-5 py-2.5 font-body text-xs tracking-[0.25em] text-primary uppercase transition hover:bg-primary/10"
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          ))}
          <AddButton
            label="Add link"
            onClick={() =>
              update(
                ["contact", "links"],
                [...contact.links, { id: newId("l"), label: "New link", href: "https://" }],
              )
            }
          />
        </div>
      </Reveal>
    </SectionShell>
  );
}
