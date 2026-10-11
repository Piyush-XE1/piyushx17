/* ============================================================================
 *  PORTFOLIO CONTENT
 *  --------------------------------------------------------------------------
 *  Facts, links and copy live here so the presentation components stay purely
 *  structural. Keep project links and contact details honest: an empty string
 *  is rendered as “not available” rather than as a fabricated destination.
 * ==========================================================================*/

export type Project = {
  /** Row number shown in the project index, e.g. "01". */
  index: string;
  title: string;
  year: string;
  description: string;
  /** Rendered as a typographic list, not a badge wall. */
  stack: readonly string[];
  /** Live URL. An empty string is shown as unavailable. */
  link: string;
  /** Source repository. An empty string is shown as unavailable. */
  repository: string;
  /** Image in /public. An empty string renders an honest placeholder frame. */
  image: string;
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
    name: "Piyush Yadav",
    firstName: "Piyush",
    lastName: "Yadav",
    /** Kept for the compact page-load mark. */
    wordmark: "PIYUSH",
    monogram: "PY",
    role: "BTech CSE · AI Enthusiast",
  },

  nav: [
    { id: "about", label: "About" },
    { id: "work", label: "Work" },
    { id: "journey", label: "Journey" },
    { id: "toolkit", label: "Toolkit" },
    { id: "contact", label: "Contact" },
  ],

  hero: {
    eyebrow: "Student developer · Building since 2025",
    line: "First-year CSE student. I build with AI and ship fast.",
    meta: [
      { label: "Course", value: "BTech CSE '29" },
      { label: "Status", value: "Open to internships" },
    ],
  },

  marquee: [
    "React / TypeScript",
    "AI Pair Programming",
    "C / C++",
    "Python",
    "Product Thinking",
    "Fast Iteration",
  ],

  about: {
    label: "(01) About",
    note: "The person behind the screen",
    heading: "Learning *through* the work.",
    paragraph:
      "I'm Piyush, a first-year BTech Computer Science student graduating in 2029. I wrote my first lines of code in 2025, before college, and kept going. I work in C, C++, Python and JavaScript — and I use *AI tooling daily* as leverage: prompting, pairing, reviewing, shipping. Most of what I know came from *building small things* and opening them in a browser.",
    log: {
      label: "(03) Milestones",
      note: "The log so far",
      title: "A short record of *becoming* a developer.",
      entries: [
        {
          year: "2025",
          title: "First lines of code",
          detail:
            "Started coding before college, built small things and kept opening them in a browser.",
        },
        {
          year: "2026",
          title: "Shipped first AI-built product",
          detail: "Built and shipped a web product with AI-assisted tooling, then kept iterating.",
        },
        {
          year: "2026",
          title: "Started BTech CSE",
          detail: "Began a BTech in Computer Science, working toward graduation in 2029.",
        },
      ] satisfies LogEntry[],
    },
  },

  work: {
    label: "(02) Selected work",
    note: "Real projects, real repositories",
    heading: "Things built *to be used.*",
    projects: [
      {
        index: "01",
        title: "SkillSync OS",
        year: "2026",
        description:
          "A local-first personal operating system that brings learning, projects, planning, habits, notes, focus, academics and career into one workspace. Persisted records are schema-versioned and validated, with a dedicated Android shell.",
        stack: ["React 19", "TypeScript", "TanStack Start", "Zustand", "Zod", "Capacitor"],
        link: "",
        repository: "https://github.com/Piyush-XE1/skillsync-os",
        image: "/work/skillsync-os.webp",
        imageAlt: "SkillSync OS S-shaped blue and violet product mark on a dark background",
      },
      {
        index: "02",
        title: "The Wandering Nomads",
        year: "2026",
        description:
          "A founder-led travel platform for showcasing authentic expeditions across India. Published content is backed by Supabase, with an owner dashboard for managing the experience.",
        stack: ["React 19", "TypeScript", "TanStack Start", "Tailwind CSS", "Supabase"],
        link: "https://thewanderingnomads.lovable.app",
        repository: "https://github.com/Piyush-XE1/thewanderingnomads",
        image: "/work/wandering-nomads.jpg",
        imageAlt: "Sunlight breaking over a Himalayan mountain range for The Wandering Nomads",
      },
    ] satisfies Project[],
  },

  toolkit: {
    label: "(04) Toolkit",
    note: "What I actually use",
    heading: "Tools I *reach for.*",
    rows: [
      {
        label: "Programming",
        items: ["C / C++", "Python", "JavaScript / TypeScript", "HTML & CSS"],
      },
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

  contact: {
    label: "(05) Contact",
    note: "Open to internships",
    eyebrow: "Start a conversation",
    headline: {
      lead: "Let's make",
      emphasis: "something useful.",
    },
    /** Add a real address when ready. Empty means it is not published. */
    email: "",
    body: "Open to internships, collaborations and problems worth solving. Email will be published here when it is available; GitHub is the best current route.",
    links: [
      { label: "GitHub", href: "https://github.com/Piyush-XE1" },
      { label: "Live portfolio", href: "https://piyushx17.lovable.app" },
    ],
    footer: {
      note: "Designed and built by Piyush",
      stack: "React · GSAP · Lenis",
    },
  },
} as const;

export type Portfolio = typeof portfolio;
