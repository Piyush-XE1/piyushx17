/* ============================================================================
 *  PORTFOLIO CONTENT — the only file you need to edit.
 *  --------------------------------------------------------------------------
 *  Facts, links and copy live here. Anything tagged [REPLACE] is a placeholder
 *  waiting for your real content:
 *
 *    - contact.email          → your real email address
 *    - projects[].title       → real project names
 *    - projects[].description → what the thing actually does
 *    - projects[].image       → path to a screenshot in /public
 *    - projects[].link        → live URL ("" renders a placeholder label)
 *
 *  Everything strings, lists and links. No other file needs editing.
 * ==========================================================================*/

export type Project = {
  /** Row number shown in the index, e.g. "01". */
  index: string;
  title: string;
  year: string;
  description: string;
  /** Rendered as plain mono text — a stack, not a badge wall. */
  stack: readonly string[];
  /** Live URL. "" renders a clearly marked placeholder. */
  link: string;
  /** Image in /public, e.g. "/work/project-one.png". "" renders a placeholder frame. */
  image: string;
  /** Alt text for the image. */
  imageAlt: string;
};

export type LogEntry = {
  year: string;
  title: string;
  detail: string;
};

export type ToolkitRow = {
  label: string;
  items: readonly string[];
};

export const portfolio = {
  identity: {
    name: "Piyush",
    /** Wordmark letters, rendered individually for the masked reveal. */
    wordmark: "PIYUSH",
    /** Nav monogram. */
    monogram: "PX",
    role: "BTech CSE · AI Enthusiast",
  },

  nav: [
    { id: "work", label: "Work" },
    { id: "about", label: "About" },
    { id: "toolkit", label: "Toolkit" },
    { id: "contact", label: "Contact" },
  ],

  hero: {
    line: "First-year CSE student. I build with AI and ship fast.",
    meta: [
      { label: "Course", value: "BTech CSE '29" },
      { label: "Status", value: "Open to internships" },
    ],
  },

  /* (01) WORK — replace with your real projects. */
  work: {
    label: "(01) Work",
    note: "Selected projects",
    projects: [
      {
        index: "01",
        title: "Project One [REPLACE]",
        year: "2026",
        description:
          "[REPLACE] What it does, who it is for, and the one problem it solves. Keep it to two or three plain sentences — no adjectives doing the work of facts.",
        stack: ["JavaScript", "Prompt Engineering", "Lovable"],
        link: "https://piyushx17.lovable.app",
        image: "",
        imageAlt: "",
      },
      {
        index: "02",
        title: "Project Two [REPLACE]",
        year: "2026",
        description:
          "[REPLACE] What it does, who it is for, and the one problem it solves. Keep it to two or three plain sentences — no adjectives doing the work of facts.",
        stack: ["Python", "AI Pair Programming"],
        link: "",
        image: "",
        imageAlt: "",
      },
    ],
  },

  /* (02) ABOUT — one oversized paragraph, then the Log. */
  about: {
    label: "(02) About",
    note: "Plain version",
    paragraph:
      "I'm Piyush, a first-year BTech Computer Science student graduating in 2029. I wrote my first lines of code in 2025, before college, and kept going. I work in C, C++, Python and JavaScript — and I use AI tooling daily as leverage: prompting, pairing, reviewing, shipping. Most of what I know came from building small things and opening them in a browser.",
    log: {
      title: "Log",
      entries: [
        {
          year: "2025",
          title: "First lines of code",
          detail: "[REPLACE] How you started — what you built, what made it click.",
        },
        {
          year: "2026",
          title: "Shipped first AI-built product",
          detail: "[REPLACE] What the product is and where it lives.",
        },
        {
          year: "2026",
          title: "Started BTech CSE",
          detail: "[REPLACE] Semesters, coursework or focus areas worth naming.",
        },
      ] satisfies LogEntry[],
    },
  },

  /* (03) TOOLKIT — typographic table, no icons. */
  toolkit: {
    label: "(03) Toolkit",
    note: "What I actually use",
    rows: [
      { label: "Programming", items: ["C / C++", "Python", "JavaScript", "HTML & CSS"] },
      {
        label: "AI & Tools",
        items: ["Prompt Engineering", "Lovable", "Vibe Coding", "AI Pair Programming"],
      },
      {
        label: "Mindset",
        items: ["Fast iteration", "Learning in public", "Product thinking", "Problem solving"],
      },
    ] satisfies ToolkitRow[],
  },

  /* (04) CONTACT — [REPLACE] the email address. */
  contact: {
    label: "(04) Contact",
    note: "Open to internships",
    eyebrow: "Email",
    email: "hello@example.com",
    body: "Open to internships, collaborations and problems worth solving. Email is the fastest way to reach me.",
    links: [
      { label: "GitHub", href: "https://github.com/Piyush-XE17" },
      { label: "Live app", href: "https://piyushx17.lovable.app" },
    ],
    footer: {
      note: "Designed and built by Piyush",
      stack: "React · GSAP · Lenis",
    },
  },
} as const;

export type Portfolio = typeof portfolio;
