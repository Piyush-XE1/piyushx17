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
  /** Honest disclosure for projects that are still prototypes or concepts. */
  stage?: string;
  description: string;
  /** Rendered as a typographic list, not a badge wall. */
  stack: readonly string[];
  /** Live URL. An empty string is shown as unavailable. */
  link: string;
  /** Source repository. An empty string is shown as unavailable. */
  repository: string;
  /** Project banner in /public: a real asset or an editorial vector banner. */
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
    role: "B.Tech CSE · Student Developer",
  },

  nav: [
    { id: "about", label: "About" },
    { id: "work", label: "Work" },
    { id: "journey", label: "Journey" },
    { id: "toolkit", label: "Toolkit" },
    { id: "contact", label: "Contact" },
  ],

  hero: {
    eyebrow: "Computer Science student · Building since 2025",
    line: "I turn ideas into digital products and *learn by building*, experimenting, and iterating.",
    meta: [
      { label: "Course", value: "B.Tech CSE '30" },
      { label: "Status", value: "Open to internships & collaborations" },
    ],
  },

  marquee: [
    "SOFTWARE DEVELOPER IN PROGRESS",
    "AI-ASSISTED DEVELOPMENT",
    "BUILDING REAL PRODUCTS",
    "BTECH CSE '30",
    "ALWAYS EXPERIMENTING",
    "IDEAS INTO SOFTWARE",
  ],

  about: {
    label: "01 / About",
    note: "The person behind the screen",
    heading: "Learning *through* the work.",
    paragraphs: {
      introduction:
        "I'm Piyush Yadav, a first-year Computer Science Engineering student who enjoys *turning ideas into real digital products.* I explore web development, experiment with new technologies, and learn by building things rather than keeping ideas on paper.",
      approach:
        "My workflow combines programming fundamentals with *AI-assisted development, rapid prototyping, and iterative problem-solving.* I'm particularly interested in *software engineering and AI/ML*, and I'm focused on building practical projects while strengthening my technical foundations.",
    },
    facts: [
      {
        label: "College / university",
        value: "Ajay Kumar Garg Engineering College (AKGEC)",
      },
      { label: "Degree", value: "B.Tech in Computer Science and Engineering" },
      { label: "Expected graduation", value: "2030" },
    ],
    log: {
      label: "03 / Milestones",
      note: "The log so far",
      title: "A short record of *becoming* a developer.",
      entries: [
        {
          year: "2025",
          title: "Programming journey begins",
          detail:
            "Started exploring programming and building a foundation through self-directed learning. It was the first step in a journey focused on learning by making.",
        },
        {
          year: "2026",
          title: "Started B.Tech in Computer Science",
          detail:
            "Began my engineering journey at Ajay Kumar Garg Engineering College while exploring programming, software development, and AI-assisted product building.",
        },
        {
          year: "2026",
          title: "Built personal software projects",
          detail:
            "Started developing practical web projects, experimenting with interfaces, product ideas, and AI-assisted development workflows.",
        },
      ] satisfies LogEntry[],
    },
  },

  work: {
    label: "02 / Selected work",
    note: "Live projects, experiments and prototypes",
    heading: "Ideas into *software.*",
    intro:
      "A collection of web projects and product experiments—from learning tools and travel experiences to openly labelled prototypes.",
    projects: [
      {
        index: "01",
        title: "SkillSync OS",
        year: "2026",
        stage: "Live project",
        description:
          "A personal growth and learning platform designed to organize learning roadmaps, projects, habits, and planning in one place.",
        stack: ["React", "AI-Assisted Development", "Productivity", "EdTech"],
        link: "https://skillsyncos.lovable.app/",
        repository: "https://github.com/Piyush-XE1/skillsync-os",
        image: "/work/skillsync-os-logo.png",
        imageAlt: "SkillSync OS S-shaped product logo fitted to a dark banner",
      },
      {
        index: "02",
        title: "The Wandering Nomads",
        year: "2026",
        stage: "Live website",
        description:
          "A premium travel website showcasing a travel brand through an engaging digital experience and polished frontend design.",
        stack: ["Web Development", "Frontend", "UI/UX", "Travel"],
        link: "https://thewanderingnomads.lovable.app",
        repository: "https://github.com/Piyush-XE1/thewanderingnomads",
        image: "/work/wandering-nomads-logo-banner.svg",
        imageAlt:
          "The Wandering Nomads black hiking wordmark on a white paper label over a Himalayan trek photograph",
      },
      {
        index: "03",
        title: "Orator",
        year: "2026",
        stage: "Prototype",
        description:
          "A communication-focused project exploring ways to help users develop their speaking and communication skills.",
        stack: ["Web Development", "Communication", "UI/UX"],
        link: "https://orator-x.lovable.app/",
        repository: "https://github.com/Piyush-XE1/curio-landing",
        image: "/work/orator-banner.svg",
        imageAlt:
          "A glowing amber orb with orange and cyan crescent waves, echoing the Orator logo",
      },
      {
        index: "04",
        title: "CampusConnect",
        year: "2026",
        stage: "Prototype · working title",
        description:
          "A platform concept for discovering events, competitions, hackathons, and other opportunities hosted by colleges beyond your own campus.",
        stack: ["Web Development", "Campus Community", "Event Discovery", "EdTech"],
        link: "https://campusconnectx.lovable.app/",
        repository: "https://github.com/Piyush-XE1/campusconnectx",
        image: "/work/campusconnect-banner.svg",
        imageAlt:
          "A dark gray square radar screen with white concentric curved scanner lines for CampusConnect",
      },
    ] satisfies Project[],
  },

  toolkit: {
    label: "04 / Toolkit",
    note: "What I actually use",
    heading: "Tools I *reach for.*",
    rows: [
      {
        label: "Programming & Web Development",
        items: ["C", "Python", "Java", "C++", "HTML", "CSS", "JavaScript"],
      },
      {
        label: "AI & Development Workflow",
        items: [
          "Prompt Engineering",
          "Lovable",
          "AI-Assisted Development",
          "Rapid Prototyping",
          "Git and GitHub",
        ],
      },
      {
        label: "Strengths",
        items: [
          "Fast Iteration",
          "Product Thinking",
          "Problem Solving",
          "Self-Directed Learning",
          "Experimentation",
        ],
      },
    ] satisfies ToolkitRow[],
  },

  contact: {
    label: "05 / Contact",
    note: "Open to internships & collaborations",
    eyebrow: "Open to internships & collaborations",
    headline: {
      lead: "Let's make",
      emphasis: "something useful.",
    },
    email: "ydv.piyush.16@gmail.com",
    body: "I'm open to internships and collaborations. If you're building something thoughtful—or want to talk software, AI/ML, or an idea—I'd love to connect.",
    links: [
      { label: "LinkedIn", href: "https://linkedin.com/in/piyushx17" },
      { label: "GitHub", href: "https://github.com/Piyush-XE1" },
    ],
    footer: {
      note: "Designed and built by Piyush",
      stack: "React · GSAP · Lenis",
    },
  },
} as const;

export type Portfolio = typeof portfolio;
