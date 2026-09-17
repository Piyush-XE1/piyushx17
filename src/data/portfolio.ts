/* ============================================================================
 *  PORTFOLIO CONTENT — EDIT THIS FILE TO CHANGE THE WEBSITE
 *  --------------------------------------------------------------------------
 *  Every piece of text, link and number shown on the site lives here.
 *  Change a string, save, and the site updates. No other file needs editing.
 *
 *  Tips:
 *  - Keep the keys (e.g. `headline:`) — only change the values on the right.
 *  - Arrays (projects, milestones, skillGroups, links…) can hold as many or
 *    as few items as you like. Copy a block and paste it below to add more.
 *  - Leave a link as "" to hide it.
 * ==========================================================================*/

/* ------------------------------- types ---------------------------------- */

export type HeadlineLine = {
  text: string;
  /** Renders the line in serif italic — use it to accent one line. */
  accent?: boolean;
};

export type Project = {
  title: string;
  year: string;
  description: string;
  tags: string[];
  /** Full URL. Leave "" to hide the link. */
  link: string;
};

export type Milestone = {
  year: string;
  title: string;
  description: string;
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type SocialLink = {
  label: string;
  href: string;
};

export type Stat = {
  value: number;
  suffix?: string;
  label: string;
};

export type Portfolio = {
  identity: {
    name: string;
    /** Small monogram shown in the nav. */
    initials: string;
    role: string;
    availability: string;
  };
  hero: {
    eyebrow: string;
    headline: HeadlineLine[];
    intro: string;
    cta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  /** Words scrolling in the marquee strip under the hero. */
  marquee: string[];
  about: {
    paragraphs: string[];
    stats: Stat[];
  };
  projects: Project[];
  milestones: Milestone[];
  skillGroups: SkillGroup[];
  contact: {
    heading: string;
    /** Rendered right after `heading` in serif-italic gold. */
    headingAccent: string;
    body: string;
    email: string;
    links: SocialLink[];
  };
  footer: {
    note: string;
  };
};

/* ------------------------------ the content ------------------------------ */

export const portfolio: Portfolio = {
  identity: {
    name: "Piyush",
    initials: "P.",
    role: "BTech CSE · AI Enthusiast",
    availability: "Open to internships & collaborations",
  },

  hero: {
    eyebrow: "First-year BTech CSE · Semester 01",
    headline: [
      { text: "Turning ideas into" },
      { text: "real software,", accent: true },
      { text: "with AI as my co-pilot." },
    ],
    intro:
      "I'm a first-semester Computer Science student who already ships. I use AI tooling every day to design, build and launch working products — faster than the syllabus moves.",
    cta: { label: "View my work", href: "#work" },
    secondaryCta: { label: "Get in touch", href: "#contact" },
  },

  marquee: [
    "AI Enthusiast",
    "Vibe Coding",
    "Prompt Engineering",
    "BTech CSE '29",
    "Always Building",
    "Ship > Perfect",
  ],

  about: {
    paragraphs: [
      "I started coding before college and never stopped being curious about how things work. Now in my first semester of BTech Computer Science, I treat every idea as an excuse to build something real.",
      "My workflow is modern on purpose: I pair classic programming fundamentals with AI tools — designing, iterating and launching products that people can actually use.",
    ],
    stats: [
      { value: 2, label: "AI-built products shipped" },
      { value: 4, suffix: "+", label: "Languages explored" },
      { value: 10, suffix: "+", label: "AI tools in daily rotation" },
    ],
  },

  /* Replace these two placeholders with your real projects. */
  projects: [
    {
      title: "Project One",
      year: "2026",
      description:
        "An AI-built web app designed and shipped through vibe coding with Lovable — from prompt to production without a traditional codebase grind.",
      tags: ["AI", "Lovable", "Web App"],
      link: "https://piyushx17.lovable.app",
    },
    {
      title: "Project Two",
      year: "2026",
      description:
        "A second experiment in prompt-driven development: turning a rough idea into a working product in days, not months.",
      tags: ["GenAI", "Prompting", "Product"],
      link: "",
    },
  ],

  /* Replace with your real milestones. */
  milestones: [
    {
      year: "2026",
      title: "Shipped my first AI-built product",
      description: "Took an idea from a single prompt to a live website — my first real launch.",
    },
    {
      year: "2026",
      title: "Started BTech in Computer Science",
      description: "Semester one, already ahead of the curve with hands-on project experience.",
    },
    {
      year: "2025",
      title: "Wrote my first lines of code",
      description:
        "Taught myself the basics of a few programming languages before college even began.",
    },
  ],

  skillGroups: [
    {
      label: "Programming",
      items: ["C / C++", "Python", "JavaScript", "HTML & CSS"],
    },
    {
      label: "AI & Tools",
      items: ["Prompt Engineering", "Lovable", "Vibe Coding", "AI Pair Programming"],
    },
    {
      label: "Mindset",
      items: ["Fast iteration", "Learning in public", "Product thinking", "Problem solving"],
    },
  ],

  contact: {
    heading: "Let's build something",
    headingAccent: "together.",
    body: "I'm open to internships, collaborations and interesting problems. If you're working on something cool — or want an AI-obsessed first-year on your team — say hi.",
    email: "hello@example.com",
    links: [
      { label: "GitHub", href: "https://github.com/Piyush-XE17" },
      { label: "Live App", href: "https://piyushx17.lovable.app" },
      { label: "LinkedIn", href: "" },
    ],
  },

  footer: {
    note: "Designed & built with curiosity",
  },
};
