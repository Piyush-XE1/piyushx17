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
  /** Stable artwork key. Display order comes from array position, not this. */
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

/** A draggable paper sticker on the hero's pinboard (desktop only). */
export type Sticker = {
  text: string;
  /** Paper colour, mapped to a .sticker-* class in styles.css. */
  tone: "marigold" | "blue" | "ink" | "paper";
  /** Starting spot, as percentages of the empty strip right of the name. */
  left: number;
  top: number;
  /** Resting rotation, in degrees. */
  rotate: number;
  round?: boolean;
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
    eyebrow: "Computer Science student · Coding since 2021, building products since 2026",
    line: "I build small products end to end, and I *put them online* instead of letting them sit in a folder.",
    bio: "I'm a first-year CSE student at AKGEC, mostly self-taught. I got into this because writing a program that does something felt like a small magic trick. Still does.",
    stickers: [
      { text: "Ships > starts", tone: "marigold", left: 2, top: 17, rotate: -7 },
      { text: "Hello ✳", tone: "blue", left: 58, top: 20, rotate: 9, round: true },
      { text: "Learns in public", tone: "ink", left: 22, top: 40, rotate: 4 },
      { text: "Made in Gorakhpur", tone: "paper", left: 46, top: 57, rotate: -5 },
    ] satisfies Sticker[],
    meta: [
      { label: "Course", value: "B.Tech CSE '30" },
      { label: "Status", value: "Open to internships & collaborations" },
    ],
  },

  marquee: [
    "SOFTWARE DEVELOPER IN PROGRESS",
    "SELF-TAUGHT SINCE CLASS 9",
    "SHIPS MORE THAN HE STARTS",
    "BTECH CSE '30",
    "LEARNS IN PUBLIC",
    "IDEAS INTO SOFTWARE",
  ],

  about: {
    label: "01 / About",
    note: "The person behind the screen",
    heading: "Learning *through* the work.",
    /** One short paragraph; *asterisks* get a highlighter stroke. */
    lede: "Most of what I know came from building things badly, then fixing them. No pile of certificates, just six projects, *a few of which people actually use.*",
    facts: [
      { label: "College", value: "AKGEC, Ghaziabad" },
      { label: "Degree", value: "B.Tech, Computer Science" },
      { label: "Graduating", value: "2030" },
      { label: "Class 12 · ISC", value: "93.7%" },
      { label: "Class 10 · ICSE", value: "94%" },
      { label: "Hometown", value: "Gorakhpur, UP" },
    ],
    log: {
      label: "03 / Milestones",
      note: "The log so far",
      title: "A short record of *becoming* a developer.",
      entries: [
        {
          year: "2021",
          title: "Wrote my first program",
          detail: "A Java hello-world, typed on a phone the summer before class 9.",
        },
        {
          year: "2023",
          title: "Started actually learning",
          detail: "Taught myself Python and C++ after the class 10 boards.",
        },
        {
          year: "2024",
          title: "Built something I could show",
          detail: "A Snake game in Python. Still practising on a phone.",
        },
        {
          year: "2025",
          title: "Stopped for a year",
          detail: "A drop year for JEE. One goal, keyboard away.",
        },
        {
          year: "2026",
          title: "Picked it back up",
          detail: "Started CSE at AKGEC and shipped six projects.",
        },
      ] satisfies LogEntry[],
    },
  },

  work: {
    label: "02 / Selected work",
    note: "Live projects, experiments and prototypes",
    heading: "Ideas into *software.*",
    intro: "Two have real users. The rest taught me something.",
    projects: [
      {
        art: "02",
        title: "The Wandering Nomads",
        year: "2026",
        stage: "Live",
        description:
          "A travel site for a Himalayan tour operator, with a filterable departures board and WhatsApp booking.",
        stack: ["Web Development", "Frontend", "UI/UX", "Custom Domain", "Travel"],
        link: "https://thewanderingnomads.in/",
        repository: "",
        image: "/work/wandering-nomads.webp",
        imageAlt:
          "The Wandering Nomads black hiking wordmark on a white paper label over a Himalayan trek photograph",
      },
      {
        art: "01",
        title: "SkillSync OS",
        year: "2026",
        stage: "Live",
        description:
          "Roadmaps, side projects and habits in one screen, so a plan stops being a buried note.",
        stack: ["React", "AI-Assisted Development", "Productivity", "EdTech"],
        link: "https://skillsyncos.lovable.app/",
        repository: "https://github.com/Piyush-XE1/skillsync-os",
        image: "/work/skillsync-os.webp",
        imageAlt: "SkillSync OS S-shaped product logo fitted to a dark banner",
      },
      {
        art: "06",
        title: "FrameUP",
        year: "2026",
        stage: "Prototype",
        description:
          "Hire photographers and reel makers by occasion, city and budget. Payment waits until you approve the quote.",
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
        stage: "Prototype",
        description: "An early sketch: fests and hackathons from every campus, not just your own.",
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
          "An experiment in getting people to rehearse out loud instead of reading advice.",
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
          "Matches blood and platelet donors with nearby requests, without ever publishing an address or phone number.",
        stack: [
          "TanStack Start",
          "React",
          "TypeScript",
          "Supabase Postgres",
          "Row-Level Security",
          "Email & Google Auth",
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
    note: "What I actually open",
    heading: "Tools I *reach for.*",
    rows: [
      {
        label: "Languages & web",
        items: ["C", "Python", "Java", "C++", "HTML", "CSS", "JavaScript"],
      },
      {
        label: "AI workflow",
        items: [
          "Prompt Engineering",
          "Lovable",
          "AI-Assisted Development",
          "Rapid Prototyping",
          "Git and GitHub",
        ],
      },
      {
        label: "How I work",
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
    body: "Looking for an internship, or just a good conversation about building things. I answer everything.",
    links: [
      { label: "LinkedIn", href: "https://linkedin.com/in/piyushx17" },
      { label: "GitHub", href: "https://github.com/Piyush-XE1" },
      { label: "Instagram", href: "https://instagram.com/piyush_xe1" },
    ],
    footer: {
      note: "Designed and built by Piyush",
      stack: "React · TanStack Start",
    },
  },
} as const;

export type Portfolio = typeof portfolio;
