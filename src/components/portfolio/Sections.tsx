import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useEditor } from "./EditorContext";
import { AddButton, EditableImage, EditableText, ItemControls } from "./Editable";
import { Emerge, Magnetic, Scene } from "./Section";
import { newId } from "@/lib/content-types";

/* ------------------------------------------------------------------ */
/* HERO — full screen, no cards, no panels                             */
/* ------------------------------------------------------------------ */

export function HeroScene() {
  const { content } = useEditor();
  const { hero } = content;
  const reduced = useReducedMotion();

  const letters = hero.name.split("");

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full items-end px-7 pt-32 pb-24 md:items-center md:px-16 md:pb-16"
    >
      <div className="relative w-full max-w-2xl">
        <Emerge>
          <div className="mb-9 flex items-center gap-4">
            <span className="hairline-x w-14" />
            <EditableText
              path={["hero", "eyebrow"]}
              value={hero.eyebrow}
              as="span"
              className="micro"
            />
          </div>
        </Emerge>

        {useEditor().editing ? (
          <EditableText
            path={["hero", "name"]}
            value={hero.name}
            className="font-display text-6xl leading-[0.86] md:text-[8rem]"
          />
        ) : (
          <h1
            aria-label={hero.name}
            className="font-display text-[3.4rem] leading-[0.85] tracking-[-0.02em] md:text-[8.5rem]"
          >
            {letters.map((ch, i) => (
              <motion.span
                key={`${ch}-${i}`}
                aria-hidden
                className="inline-block"
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 40, filter: "blur(14px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 1.2,
                  delay: 0.15 + i * 0.035,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {ch === " " ? "\u00A0" : ch}
              </motion.span>
            ))}
          </h1>
        )}

        <Emerge delay={520} className="mt-8 max-w-md space-y-2">
          <EditableText
            path={["hero", "title"]}
            value={hero.title}
            as="p"
            className="text-lg text-foreground/90 md:text-2xl"
          />
          <EditableText
            path={["hero", "subtitle"]}
            value={hero.subtitle}
            as="p"
            className="text-sm leading-relaxed text-muted-foreground md:text-base"
            multiline
          />
        </Emerge>

        <Emerge delay={760} className="mt-14">
          <Magnetic>
            <a
              href={hero.ctaHref || "#journey"}
              className="group inline-flex items-center gap-4 text-sm tracking-[0.28em] uppercase"
            >
              <span className="relative">
                <EditableText path={["hero", "ctaLabel"]} value={hero.ctaLabel} as="span" />
                <span className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-cyan transition-transform duration-700 group-hover:scale-x-100" />
              </span>
              <ArrowDown className="h-4 w-4 text-cyan transition-transform duration-500 group-hover:translate-y-1" />
            </a>
          </Magnetic>
        </Emerge>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* JOURNEY — a timeline the camera travels through                     */
/* ------------------------------------------------------------------ */

function JourneyEntry({
  index,
  item,
  onRemove,
}: {
  index: number;
  item: { id: string; year: string; title: string; description: string };
  onRemove: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const z = useTransform(scrollYProgress, [0, 0.5, 1], reduced ? [1, 1, 1] : [0.86, 1, 0.86]);
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? [0, 0] : index % 2 ? [60, -20] : [-60, 20],
  );

  return (
    <motion.div
      ref={ref}
      style={{ scale: z, x }}
      className="group relative grid grid-cols-[auto_1fr] gap-6 py-10 md:gap-12"
    >
      <ItemControls onRemove={onRemove} className="top-8 right-0" />
      <div className="relative flex flex-col items-center">
        <span className="mt-2 h-2 w-2 rotate-45 border border-cyan/70 transition-all duration-500 group-hover:bg-cyan group-hover:shadow-[0_0_22px_4px_color-mix(in_oklab,var(--cyan)_45%,transparent)]" />
        <span className="hairline-y mt-3 flex-1" />
      </div>

      <div className="max-w-xl">
        <EditableText
          path={["achievements", "items", index, "year"]}
          value={item.year}
          as="span"
          className="micro"
        />
        <EditableText
          path={["achievements", "items", index, "title"]}
          value={item.title}
          as="h3"
          className="font-display mt-3 text-3xl leading-none transition-colors duration-500 group-hover:text-white md:text-5xl"
        />
        <EditableText
          path={["achievements", "items", index, "description"]}
          value={item.description}
          as="p"
          className="mt-3 text-sm leading-relaxed text-muted-foreground"
          multiline
        />
      </div>
    </motion.div>
  );
}

export function JourneyScene() {
  const { content, update } = useEditor();
  const items = content.achievements.items;

  return (
    <Scene id="journey" label="II — Journey" className="min-h-[100svh] items-start pt-36">
      <div className="mx-auto w-full max-w-4xl">
        <Emerge>
          <EditableText
            path={["achievements", "heading"]}
            value={content.achievements.heading}
            as="h2"
            className="font-display mb-16 text-5xl leading-none md:text-7xl"
          />
        </Emerge>

        <div className="relative">
          <span className="hairline-y absolute top-0 left-[3px] h-full" />
          {items.map((item, i) => (
            <JourneyEntry
              key={item.id}
              index={i}
              item={item}
              onRemove={() =>
                update(
                  ["achievements", "items"],
                  items.filter((entry) => entry.id !== item.id),
                )
              }
            />
          ))}
        </div>

        <div className="mt-10 pl-12">
          <AddButton
            label="Add milestone"
            onClick={() =>
              update(
                ["achievements", "items"],
                [
                  ...items,
                  { id: newId("j"), year: "Next", title: "New milestone", description: "" },
                ],
              )
            }
          />
        </div>
      </div>
    </Scene>
  );
}

/* ------------------------------------------------------------------ */
/* SKILLS — floating objects, not cards                                */
/* ------------------------------------------------------------------ */

const ORBIT = [
  { top: "6%", left: "4%", d: 9 },
  { top: "26%", left: "58%", d: 12 },
  { top: "48%", left: "12%", d: 10 },
  { top: "70%", left: "62%", d: 14 },
  { top: "16%", left: "34%", d: 11 },
  { top: "58%", left: "38%", d: 8 },
  { top: "82%", left: "18%", d: 13 },
  { top: "36%", left: "80%", d: 10 },
];

function SkillNode({
  label,
  slot,
  path,
}: {
  label: string;
  slot: (typeof ORBIT)[number];
  path: (string | number)[];
}) {
  const { editing } = useEditor();
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      data-magnetic
      className="md:absolute"
      style={
        editing
          ? undefined
          : {
              top: slot.top,
              left: slot.left,
              animation: `float-node ${slot.d}s ease-in-out infinite`,
            }
      }
      onPointerMove={(e) => {
        if (!ref.current || editing) return;
        const r = ref.current.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        ref.current.style.setProperty("--tx", `${dx * 10}px`);
        ref.current.style.setProperty("--ty", `${dy * 10}px`);
        ref.current.style.setProperty("--rx", `${-dy * 12}deg`);
        ref.current.style.setProperty("--ry", `${dx * 14}deg`);
      }}
      onPointerLeave={() => {
        ref.current?.style.setProperty("--tx", "0px");
        ref.current?.style.setProperty("--ty", "0px");
        ref.current?.style.setProperty("--rx", "0deg");
        ref.current?.style.setProperty("--ry", "0deg");
      }}
    >
      <span className="skill-node">
        <EditableText path={path} value={label} as="span" />
      </span>
    </div>
  );
}

export function SkillsScene() {
  const { content, update, editing } = useEditor();
  const groups = content.skills.groups;
  const flat = groups.flatMap((group, gi) =>
    group.items.map((item, ii) => ({ group, gi, ii, item })),
  );

  return (
    <Scene id="skills" label="III — Skills">
      <div className="mx-auto w-full max-w-5xl">
        <Emerge>
          <EditableText
            path={["skills", "heading"]}
            value={content.skills.heading}
            as="h2"
            className="font-display mb-4 text-5xl leading-none md:text-7xl"
          />
        </Emerge>

        <div className="relative mt-12 flex flex-wrap gap-4 md:h-[62vh] md:min-h-[420px] md:block">
          {flat.map(({ gi, ii, item }, k) => (
            <SkillNode
              key={`${gi}-${ii}`}
              label={item}
              slot={ORBIT[k % ORBIT.length]}
              path={["skills", "groups", gi, "items", ii]}
            />
          ))}
        </div>

        {editing && (
          <div className="mt-14 space-y-6">
            {groups.map((group, gi) => (
              <div key={group.id} className="relative">
                <ItemControls
                  onRemove={() =>
                    update(
                      ["skills", "groups"],
                      groups.filter((g) => g.id !== group.id),
                    )
                  }
                  className="top-0 right-0"
                />
                <EditableText
                  path={["skills", "groups", gi, "label"]}
                  value={group.label}
                  as="span"
                  className="micro"
                />
                <div className="mt-3 flex flex-wrap gap-3">
                  {group.items.map((item, ii) => (
                    <div key={ii} className="flex items-center gap-2">
                      <EditableText
                        path={["skills", "groups", gi, "items", ii]}
                        value={item}
                        as="span"
                        className="text-sm"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          update(
                            ["skills", "groups", gi, "items"],
                            group.items.filter((_, x) => x !== ii),
                          )
                        }
                        className="micro text-destructive"
                      >
                        remove
                      </button>
                    </div>
                  ))}
                  <AddButton
                    label="Add skill"
                    onClick={() =>
                      update(["skills", "groups", gi, "items"], [...group.items, "New skill"])
                    }
                  />
                </div>
              </div>
            ))}
            <AddButton
              label="Add group"
              onClick={() =>
                update(
                  ["skills", "groups"],
                  [...groups, { id: newId("s"), label: "New group", items: ["Skill"] }],
                )
              }
            />
          </div>
        )}
      </div>
    </Scene>
  );
}

/* ------------------------------------------------------------------ */
/* PROJECTS — spaces, not a grid                                       */
/* ------------------------------------------------------------------ */

function ProjectSpace({
  index,
  item,
  onRemove,
}: {
  index: number;
  item: { id: string; title: string; description: string; tags: string[]; link: string; imageUrl: string };
  onRemove: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { content, update, editing } = useEditor();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [90, -90]);
  const titleX = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [40, -40]);
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.45, 0]);

  return (
    <div
      ref={ref}
      className="relative flex min-h-[100svh] items-center px-7 py-24 md:px-16"
      id={index === 0 ? "projects" : undefined}
    >
      <ItemControls onRemove={onRemove} className="top-28 right-7" />

      {/* full-bleed depth layer instead of a card */}
      <motion.div
        style={{ y: imgY, opacity: glow }}
        className="pointer-events-none absolute inset-0 -z-[1]"
      >
        <div
          className="absolute top-1/2 right-0 h-[70vh] w-[70vw] -translate-y-1/2"
          style={{
            background:
              "radial-gradient(50% 50% at 60% 50%, color-mix(in oklab, var(--violet) 30%, transparent), transparent 70%)",
            filter: "blur(20px)",
          }}
        />
      </motion.div>

      <div className="grid w-full gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div>
          <span className="micro">{String(index + 1).padStart(2, "0")}</span>
          <motion.div style={{ x: titleX }}>
            <EditableText
              path={["projects", "items", index, "title"]}
              value={item.title}
              as="h3"
              className="font-display mt-4 text-[2.6rem] leading-[0.9] md:text-[5.5rem]"
            />
          </motion.div>

          <EditableText
            path={["projects", "items", index, "description"]}
            value={item.description}
            as="p"
            className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base"
            multiline
          />

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2">
            {item.tags.map((tag, ti) => (
              <span key={ti} className="flex items-center gap-3">
                <EditableText
                  path={["projects", "items", index, "tags", ti]}
                  value={tag}
                  as="span"
                  className="micro text-foreground/70"
                />
                {editing && (
                  <button
                    type="button"
                    onClick={() =>
                      update(
                        ["projects", "items", index, "tags"],
                        item.tags.filter((_, x) => x !== ti),
                      )
                    }
                    className="micro text-destructive"
                  >
                    x
                  </button>
                )}
                {ti < item.tags.length - 1 && !editing && (
                  <span className="text-muted-foreground/40">/</span>
                )}
              </span>
            ))}
            {editing && (
              <AddButton
                label="Tag"
                onClick={() =>
                  update(["projects", "items", index, "tags"], [...item.tags, "New tag"])
                }
              />
            )}
          </div>

          {editing ? (
            <div className="mt-6">
              <span className="micro">Link</span>
              <EditableText
                path={["projects", "items", index, "link"]}
                value={item.link}
                className="mt-2 text-sm"
              />
            </div>
          ) : (
            item.link && (
              <Magnetic className="mt-9 block">
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 text-sm tracking-[0.28em] uppercase"
                >
                  Enter
                  <span className="h-px w-10 bg-cyan transition-all duration-500 group-hover:w-16" />
                </a>
              </Magnetic>
            )
          )}
        </div>

        <motion.div style={{ y: imgY }} className="relative">
          <div className="project-veil">
            <EditableImage
              path={["projects", "items", index, "imageUrl"]}
              value={item.imageUrl}
              alt={item.title}
              className="aspect-[4/5] w-full"
              fallback={
                <div
                  className="h-full w-full"
                  style={{
                    background:
                      "linear-gradient(160deg, color-mix(in oklab, var(--primary) 22%, transparent), transparent 55%), radial-gradient(60% 50% at 40% 30%, color-mix(in oklab, var(--cyan) 18%, transparent), transparent 70%)",
                  }}
                />
              }
            />
          </div>
          <span className="hairline-x mt-6 block w-2/3" />
          <span className="micro mt-3 block">{content.projects.heading}</span>
        </motion.div>
      </div>
    </div>
  );
}

export function ProjectsScenes() {
  const { content, update } = useEditor();
  const items = content.projects.items;

  return (
    <div className="relative">
      <div className="px-7 pt-24 md:px-16">
        <Emerge>
          <EditableText
            path={["projects", "heading"]}
            value={content.projects.heading}
            as="h2"
            className="font-display text-5xl leading-none md:text-7xl"
          />
        </Emerge>
      </div>

      {items.map((item, i) => (
        <ProjectSpace
          key={item.id}
          index={i}
          item={item}
          onRemove={() =>
            update(
              ["projects", "items"],
              items.filter((entry) => entry.id !== item.id),
            )
          }
        />
      ))}

      <div className="px-7 pb-10 md:px-16">
        <AddButton
          label="Add project"
          onClick={() =>
            update(
              ["projects", "items"],
              [
                ...items,
                {
                  id: newId("p"),
                  title: "New project",
                  description: "",
                  tags: [],
                  link: "",
                  imageUrl: "",
                },
              ],
            )
          }
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* VISION                                                              */
/* ------------------------------------------------------------------ */

export function VisionScene() {
  const { content } = useEditor();

  return (
    <Scene id="vision" label="V — Vision">
      <div className="mx-auto max-w-3xl text-center">
        <Emerge>
          <span className="hairline-x mx-auto mb-10 block w-24" />
          <EditableText
            path={["about", "heading"]}
            value={content.about.heading}
            as="h2"
            className="font-display text-5xl leading-none md:text-7xl"
          />
        </Emerge>
        <Emerge delay={180}>
          <EditableText
            path={["about", "body"]}
            value={content.about.body}
            as="p"
            className="mt-10 text-base leading-[1.85] text-foreground/80 md:text-2xl md:leading-[1.7]"
            multiline
          />
          <span className="hairline-x mx-auto mt-12 block w-24" />
        </Emerge>
      </div>
    </Scene>
  );
}

/* ------------------------------------------------------------------ */
/* CONTACT                                                             */
/* ------------------------------------------------------------------ */

export function ContactScene() {
  const { content, update, editing } = useEditor();
  const { contact } = content;

  return (
    <Scene id="contact" label="VI — Contact">
      <div className="mx-auto w-full max-w-4xl">
        <Emerge>
          <EditableText
            path={["contact", "heading"]}
            value={contact.heading}
            as="h2"
            className="font-display text-5xl leading-none md:text-7xl"
          />
          <EditableText
            path={["contact", "body"]}
            value={contact.body}
            as="p"
            className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base"
            multiline
          />
        </Emerge>

        <Emerge delay={160} className="mt-14">
          {editing ? (
            <EditableText
              path={["contact", "email"]}
              value={contact.email}
              className="font-display text-3xl"
            />
          ) : (
            <Magnetic strength={10}>
              <a
                href={`mailto:${contact.email}`}
                className="font-display group inline-block text-3xl leading-none break-all md:text-6xl"
              >
                {contact.email}
                <span className="mt-3 block h-px w-full origin-left scale-x-0 bg-cyan transition-transform duration-700 group-hover:scale-x-100" />
              </a>
            </Magnetic>
          )}
        </Emerge>

        <div className="mt-16 flex flex-wrap gap-x-10 gap-y-6">
          {contact.links.map((link, i) => (
            <div key={link.id} className="relative">
              {editing ? (
                <div className="space-y-2">
                  <EditableText
                    path={["contact", "links", i, "label"]}
                    value={link.label}
                    className="text-sm"
                  />
                  <EditableText
                    path={["contact", "links", i, "href"]}
                    value={link.href}
                    className="text-sm"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      update(
                        ["contact", "links"],
                        contact.links.filter((l) => l.id !== link.id),
                      )
                    }
                    className="micro text-destructive"
                  >
                    remove
                  </button>
                </div>
              ) : (
                <Magnetic>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-3 text-sm tracking-[0.28em] uppercase text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                    <span className="h-px w-6 bg-cyan/60 transition-all duration-500 group-hover:w-12" />
                  </a>
                </Magnetic>
              )}
            </div>
          ))}
          <AddButton
            label="Add link"
            onClick={() =>
              update(
                ["contact", "links"],
                [...contact.links, { id: newId("l"), label: "New link", href: "" }],
              )
            }
          />
        </div>
      </div>
    </Scene>
  );
}
