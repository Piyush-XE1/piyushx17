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
  /** Rendered as the "Vision" scene. */
  about: { heading: string; body: string; imageUrl: string };
  projects: { heading: string; items: ProjectItem[] };
  /** Rendered as the "Journey" timeline scene. */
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
    eyebrow: "First-Year Computer Science Student",
    name: "PIYUSH YADAV",
    title: "Aspiring AI Engineer",
    subtitle: "Building products, systems, and the person behind them.",
    ctaLabel: "Explore journey",
    ctaHref: "#journey",
  },
  about: {
    heading: "Vision",
    body: "I am building toward one thing: becoming an engineer who can take an idea from a raw thought to a system people rely on. Intelligence, discipline and taste — trained daily, compounded over years.",
    imageUrl: "",
  },
  projects: {
    heading: "Projects",
    items: [
      {
        id: "p-skillsync",
        title: "SkillSync OS",
        description:
          "A personal operating system for skill acquisition — tracks intent, practice and output, then tells you what to do next.",
        tags: ["AI", "Systems", "Product"],
        link: "",
        imageUrl: "",
      },
      {
        id: "p-portfolio",
        title: "Portfolio",
        description:
          "This world. A real-time 3D environment written as a statement of intent rather than a résumé.",
        tags: ["Three.js", "Shaders", "Design"],
        link: "",
        imageUrl: "",
      },
      {
        id: "p-travel",
        title: "Travel platform",
        description:
          "A journey-planning platform that turns scattered inspiration into an itinerary you can actually execute.",
        tags: ["Full-stack", "UX", "Data"],
        link: "",
        imageUrl: "",
      },
    ],
  },
  achievements: {
    heading: "Journey",
    items: [
      {
        id: "j-icse",
        year: "ICSE",
        title: "93.7%",
        description: "First real proof that consistency beats intensity.",
      },
      {
        id: "j-isc",
        year: "ISC",
        title: "93.7%",
        description: "Held the same standard under far heavier load.",
      },
      {
        id: "j-jee",
        year: "JEE",
        title: "Preparation",
        description: "Two years of pressure that rebuilt how I think about problems.",
      },
      {
        id: "j-rebirth",
        year: "Reset",
        title: "Operation Rebirth",
        description: "A deliberate rebuild of habits, body and focus. The turning point.",
      },
      {
        id: "j-engineering",
        year: "Now",
        title: "Beginning engineering",
        description: "First semester of Computer Science. Shipping before the syllabus asks me to.",
      },
      {
        id: "j-skillsync",
        year: "Build",
        title: "SkillSync OS",
        description: "First product taken from idea to working system.",
      },
      {
        id: "j-ai",
        year: "Focus",
        title: "Artificial intelligence",
        description: "Learning the mathematics under the models, not just the APIs.",
      },
      {
        id: "j-future",
        year: "Next",
        title: "Future vision",
        description: "Build intelligent systems that make ambitious people faster.",
      },
    ],
  },
  skills: {
    heading: "Skills",
    groups: [
      { id: "s-lang", label: "Languages", items: ["Python", "C++", "Java"] },
      { id: "s-intel", label: "Intelligence", items: ["Machine learning", "DSA"] },
      { id: "s-systems", label: "Systems", items: ["Git", "Linux"] },
      { id: "s-web", label: "Interfaces", items: ["Web development"] },
    ],
  },
  contact: {
    heading: "Contact",
    body: "Open to internships, collaborations and long conversations about where intelligence is going.",
    email: "you@example.com",
    links: [],
  },
};

export function newId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}
