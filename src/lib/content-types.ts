export type ProjectItem = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link: string;
  imageUrl: string;
};

export type AchievementItem = {
  id: string;
  year: string;
  title: string;
  description: string;
};

export type SkillGroup = {
  id: string;
  label: string;
  items: string[];
};

export type ContactLink = {
  id: string;
  label: string;
  href: string;
};

export type SiteContent = {
  hero: {
    eyebrow: string;
    name: string;
    title: string;
    subtitle: string;
    ctaLabel: string;
    ctaHref: string;
  };
  about: { heading: string; body: string; imageUrl: string };
  projects: { heading: string; items: ProjectItem[] };
  achievements: { heading: string; items: AchievementItem[] };
  skills: { heading: string; groups: SkillGroup[] };
  contact: {
    heading: string;
    body: string;
    email: string;
    links: ContactLink[];
  };
};

export const defaultContent: SiteContent = {
  hero: {
    eyebrow: "First-year BTech CSE / AI enthusiast",
    name: "Your Name",
    title: "Building intelligent things, one prompt at a time",
    subtitle:
      "I turn ideas into working software with AI as my co-pilot. Currently in semester one, already shipping.",
    ctaLabel: "See my work",
    ctaHref: "#projects",
  },
  about: {
    heading: "About",
    body: "I am a first-semester BTech Computer Science student with a head start: I already write code in a few languages and I use AI tooling every day to move faster than the syllabus.",
    imageUrl: "",
  },
  projects: { heading: "Selected work", items: [] },
  achievements: { heading: "Milestones", items: [] },
  skills: { heading: "Toolkit", groups: [] },
  contact: {
    heading: "Get in touch",
    body: "Open to internships and collaborations.",
    email: "you@example.com",
    links: [],
  },
};

export function newId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}
