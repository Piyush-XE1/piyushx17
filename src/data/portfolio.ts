/* ============================================================================
 *  PORTFOLIO CONTENT
 *  --------------------------------------------------------------------------
 *  Facts, links and copy live here so the presentation components stay purely
 *  structural. Keep project links and contact details honest: an empty string
 *  is rendered as “not available” rather than as a fabricated destination.
 *
 *  Every URL in this file was checked and returns 200 unless it is left empty.
 * ==========================================================================*/

export type Project = {
  /**
   * Stable artwork key ("01"–"04"). It selects the editorial card treatment in
   * styles.refresh.css (.project-art-01 … .project-art-04), so it must stay in
   * the 01–04 range and must NOT be used as the visible row number. Display
   * order comes from array position; the visible index is derived from it.
   */
  art: string;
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
    eyebrow: "Computer Science student · Coding since 2022, building products since 2025",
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
        "I'm Piyush Yadav, a Computer Science Engineering student at AKGEC. I learn by shipping — most of what I know came from picking a real problem, building the whole thing end to end, and *living with the consequences* of my own architecture decisions.",
      approach:
        "My recent work is full-stack: authenticated React interfaces on TanStack Start, Postgres schemas with *row-level security*, server-side sessions, request validation and role-based access control. On Heal Connect that meant a compatibility-ranked matching engine, private drafts, a moderator queue and a *56-check backend test suite*. I also build design-led marketing sites, because presentation is part of the product. My focus areas are *software engineering and AI/ML*.",
    },
    facts: [
      {
        label: "College / university",
        value: "Ajay Kumar Garg Engineering College (AKGEC), Ghaziabad",
      },
      { label: "Degree", value: "B.Tech in Computer Science and Engineering" },
      { label: "Expected graduation", value: "2030" },
      { label: "Class 12 · ISC", value: "93.7%" },
      { label: "Class 10 · ICSE", value: "94%" },
      { label: "Hometown", value: "Gorakhpur, Uttar Pradesh" },
    ],
    log: {
      label: "03 / Milestones",
      note: "The log so far",
      title: "A short record of *becoming* a developer.",
      entries: [
        {
          year: "2021",
          title: "Wrote the first program",
          detail:
            '"Hello, world" in Java, the summer before class 9. It was fascinating enough to keep pulling at — though with no PC and no guidance, there was only so far it could go.',
        },
        {
          year: "2023",
          title: "Went exploring after the boards",
          detail:
            "Class 10 behind me, I started working through Python, C++ and shell scripting on my own — the first real look at what was out there beyond a single language.",
        },
        {
          year: "2024",
          title: "First project, first algorithms",
          detail:
            "Built a classic Snake game in Python and began learning data structures and algorithms. Practised on a phone rather than a computer, which taught persistence more than it taught syntax.",
        },
        {
          year: "2025",
          title: "A deliberate pause",
          detail:
            "Set coding aside almost entirely to prepare for JEE through a drop year — one clear goal, and everything else on hold.",
        },
        {
          year: "2026",
          title: "Back to building, properly",
          detail:
            "Started B.Tech in Computer Science at AKGEC in August and picked the thread back up in July with AI-assisted product work — Heal Connect, SkillSync OS and The Wandering Nomads, shipped and iterated.",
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
        art: "02",
        title: "The Wandering Nomads",
        year: "2026",
        stage: "Live website",
        description:
          "A small-group Himalayan travel brand with a live custom domain: destination and trip pages, a filterable departures board, and a WhatsApp enquiry flow that turns browsing into a booking conversation.",
        stack: ["Web Development", "Frontend", "UI/UX", "Custom Domain", "Travel"],
        link: "https://thewanderingnomads.in/",
        repository: "",
        image: "/work/wandering-nomads-logo-banner.svg",
        imageAlt:
          "The Wandering Nomads black hiking wordmark on a white paper label over a Himalayan trek photograph",
      },
      {
        art: "01",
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
        art: "06",
        title: "FrameUP",
        year: "2026",
        stage: "Prototype",
        description:
          "A two-sided marketplace for booking photographers, filmmakers and reel creators across India. Customers filter by occasion, city, date, duration and budget; creators list packages, availability and portfolio work. Matches are ranked by reviews, response time and repeat bookings rather than by who pays more, and payment is held on the platform until a quotation is approved.",
        stack: ["React", "TypeScript", "Two-Sided Marketplace", "Search & Filtering", "UI/UX"],
        link: "https://frameup-sv.lovable.app/",
        repository: "",
        image: "/work/frameup-banner.svg",
        imageAlt:
          "A camera viewfinder with corner brackets, a coral aperture and a lime focus box over a graphite grid",
      },
      {
        art: "04",
        title: "CampusConnect",
        year: "2026",
        stage: "Prototype · working title",
        description:
          "A platform concept for discovering events, competitions, hackathons, and other opportunities hosted by colleges beyond your own campus.",
        stack: ["Web Development", "Campus Community", "Event Discovery", "EdTech"],
        link: "https://campusconnectx.lovable.app/",
        repository: "",
        image: "/work/campusconnect-banner.svg",
        imageAlt:
          "A dark gray square radar screen with white concentric curved scanner lines for CampusConnect",
      },
      {
        art: "03",
        title: "Orator",
        year: "2026",
        stage: "Prototype",
        description:
          "A communication-focused project exploring ways to help users develop their speaking and communication skills.",
        stack: ["Web Development", "Communication", "UI/UX"],
        link: "https://orator-x.lovable.app/",
        repository: "",
        image: "/work/orator-banner.svg",
        imageAlt:
          "A glowing amber orb with orange and cyan crescent waves, echoing the Orator logo",
      },
      {
        art: "05",
        title: "Heal Connect",
        year: "2026",
        stage: "Prototype",
        description:
          "A privacy-first platform for coordinating blood and platelet donation in India. Donors keep a private profile and see requests ranked by blood-group compatibility, distance and urgency; recipients raise structured requests without publishing an address, phone number or medical document; moderators work from a protected dashboard. No eligibility decision is automated — that stays with clinicians and licensed blood banks.",
        stack: [
          "TanStack Start",
          "React",
          "TypeScript",
          "Supabase Postgres",
          "Row-Level Security",
          "Google OAuth",
          "Zod",
          "Vitest",
          "PWA",
        ],
        link: "",
        repository: "https://github.com/Piyush-XE1/heal-connect",
        image: "/work/heal-connect-banner.svg",
        imageAlt:
          "Two offset rounded squares labelled donor and recipient, joined by a crimson droplet on a dotted line over a graphite grid",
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
    /** Practice profiles — a hiring signal for campus placement filters. */
    practice: [
      { label: "HackerRank", href: "https://www.hackerrank.com/profile/piyush_xe1" },
      { label: "LeetCode", href: "https://www.leetcode.com/u/MortalX17/" },
      { label: "Codewars", href: "https://www.codewars.com/users/piyush_xe1" },
    ],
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
    phone: "+91 75710 01911",
    whatsapp: "https://wa.me/917571001911",
    body: "I'm open to internships and collaborations. If you're building something thoughtful—or want to talk software, AI/ML, or an idea—I'd love to connect.",
    links: [
      { label: "LinkedIn", href: "https://linkedin.com/in/piyushx17" },
      { label: "GitHub", href: "https://github.com/Piyush-XE1" },
      { label: "Instagram", href: "https://instagram.com/piyush_xe1" },
    ],
    footer: {
      note: "Designed and built by Piyush",
      stack: "React · GSAP · Lenis",
    },
  },
} as const;

export type Portfolio = typeof portfolio;
