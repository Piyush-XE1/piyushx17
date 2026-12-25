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
  /** 1600×1000 banner in /public: real screens of the app, on its own colours. */
  image: string;
  /** 800px-wide copy, for phones and the smaller prints. */
  imageSmall: string;
  imageAlt: string;
};

export type LogEntry = {
  year: string;
  title: string;
  detail: string;
};

/** A draggable paper sticker on the hero's laptop lid (wide screens only). */
export type Sticker = {
  text: string;
  /** Paper colour, mapped to a .sticker-* class in styles.css. */
  tone: "marigold" | "blue" | "ink" | "paper";
  /** Starting spot, as percentages of the laptop drawing. */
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
      { text: "Ships > starts", tone: "marigold", left: 11, top: 13, rotate: -7 },
      { text: "Hello ✳", tone: "blue", left: 65, top: 22, rotate: 9, round: true },
      { text: "Learns in public", tone: "ink", left: 15, top: 55, rotate: 4 },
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
    lede: "Most of what I know came from building things badly, then fixing them. No pile of certificates, just ten projects, *two of which people actually use.*",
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
          detail: "Started CSE at AKGEC and built ten projects.",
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
          "A travel site for a small-group tour operator, with trips, WhatsApp booking and a dashboard the owner runs it from.",
        stack: ["TypeScript", "TanStack Start", "Supabase", "React", "Playwright", "Custom Domain"],
        link: "https://thewanderingnomads.in/",
        repository: "",
        image: "/work/wandering-nomads.webp",
        imageSmall: "/work/wandering-nomads-800.webp",
        imageAlt:
          "The Wandering Nomads home page with a group of travellers, beside a Chandratal trip page on a phone",
      },
      {
        art: "01",
        title: "SkillSync OS",
        year: "2026",
        stage: "Live",
        description:
          "Roadmaps, side projects and habits in one screen, so a plan stops being a buried note.",
        stack: ["React", "TypeScript", "Offline-First", "Capacitor Android", "Zustand", "PWA"],
        link: "https://skillsyncos.lovable.app/",
        repository: "https://github.com/Piyush-XE1/skillsync-os",
        image: "/work/skillsync-os.webp",
        imageSmall: "/work/skillsync-os-800.webp",
        imageAlt:
          "SkillSync OS dashboard in black and gold on a laptop and a phone, filled with sample data",
      },
      {
        art: "05",
        title: "Heal Connect",
        year: "2026",
        stage: "Prototype",
        description:
          "Matches blood and platelet donors with nearby requests, without ever publishing an address or phone number.",
        stack: [
          "TypeScript",
          "Supabase Postgres",
          "Row-Level Security",
          "TanStack Start",
          "React",
          "Email & Google Auth",
          "Zod",
          "Vitest",
          "PWA",
        ],
        link: "https://livora-heal.lovable.app/",
        repository: "https://github.com/Piyush-XE1/heal-connect",
        image: "/work/heal-connect.webp",
        imageSmall: "/work/heal-connect-800.webp",
        imageAlt:
          "Heal Connect home page with matched blood requests, beside its emergency guidance on a phone",
      },
      {
        art: "07",
        title: "The Wishlist",
        year: "2026",
        stage: "Released",
        description:
          "An Android app for the things you're saving up for. Put money aside and each wish fills with light until it's yours.",
        stack: ["React", "TypeScript", "Capacitor Android", "Home Screen Widgets", "Local-First"],
        link: "https://github.com/Piyush-XE1/The-Wishlist/releases/latest",
        repository: "https://github.com/Piyush-XE1/The-Wishlist",
        image: "/work/the-wishlist.webp",
        imageSmall: "/work/the-wishlist-800.webp",
        imageAlt:
          "The Wishlist in its golden daylight theme, with wishes on a strip of film, beside the dark theme on a phone",
      },
      {
        art: "06",
        title: "FrameUP",
        year: "2026",
        stage: "Prototype",
        description:
          "Hire photographers and reel makers by occasion, city and budget. Payment waits until you approve the quote.",
        stack: [
          "React",
          "TypeScript",
          "Supabase",
          "Two-Sided Marketplace",
          "Search & Filtering",
          "UI/UX",
        ],
        link: "https://frameup-sv.lovable.app/",
        repository: "",
        image: "/work/frameup.webp",
        imageSmall: "/work/frameup-800.webp",
        imageAlt:
          "FrameUP home page with a search bar over a wedding photograph, beside its project request form on a phone",
      },
      {
        art: "08",
        title: "AKTU.btech",
        year: "2026",
        stage: "Prototype",
        description:
          "A study hub for my own degree: syllabus, notes and cheatsheets for 90 AKTU CSE subjects, plus an SGPA calculator.",
        stack: ["TypeScript", "TanStack Start", "React", "PWA", "Tailwind CSS"],
        link: "",
        repository: "",
        image: "/work/aktu-btech.webp",
        imageSmall: "/work/aktu-btech-800.webp",
        imageAlt:
          "AKTU.btech home page with a map of eight semesters, beside Data Structure notes on a phone",
      },
      {
        art: "04",
        title: "CampusRadar",
        year: "2026",
        stage: "Prototype",
        description:
          "Finds hackathons and fests beyond your own campus, and tells you straight away if you're eligible.",
        stack: ["TypeScript", "TanStack Start", "React", "Event Discovery", "Vitest"],
        link: "https://campusconnectx.lovable.app/",
        repository: "",
        image: "/work/campusradar.webp",
        imageSmall: "/work/campusradar-800.webp",
        imageAlt:
          "CampusRadar map of student events around Delhi, beside a hackathon page showing eligibility on a phone",
      },
      {
        art: "03",
        title: "Orator-X",
        year: "2026",
        stage: "Prototype",
        description:
          "Speaking practice on a clock: draw a prompt, record your take, then listen back. Nothing leaves the device.",
        stack: ["TypeScript", "React", "On-Device Audio", "Capacitor Android"],
        link: "",
        repository: "",
        image: "/work/orator-x.webp",
        imageSmall: "/work/orator-x-800.webp",
        imageAlt:
          "Orator-X practice categories, beside an interview prompt with talking points on a phone",
      },
      {
        art: "09",
        title: "MetaClean",
        year: "2026",
        stage: "Prototype",
        description:
          "Shows what a photo gives away, like location and camera details, and strips it out without uploading the image.",
        stack: ["TypeScript", "React", "PWA", "Capacitor Android", "Privacy"],
        link: "",
        repository: "",
        image: "/work/metaclean.webp",
        imageSmall: "/work/metaclean-800.webp",
        imageAlt:
          "MetaClean home page, beside a photo inspection on a phone listing 33 hidden metadata fields",
      },
      {
        art: "10",
        title: "LockIMG",
        year: "2026",
        stage: "Prototype",
        description:
          "Turns a phone into a tracing table: position a diagram, lock it, put paper on top and draw. It won't move.",
        stack: ["Kotlin", "Native Android", "Custom Views", "No Permissions"],
        link: "",
        repository: "",
        image: "/work/lockimg.webp",
        imageSmall: "/work/lockimg-800.webp",
        imageAlt:
          "LockIMG wordmark beside its doodle of a picture frame held shut by a heart padlock",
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
        items: ["C", "Python", "Java", "C++", "HTML", "CSS", "JavaScript", "TypeScript"],
      },
      {
        label: "Frameworks & data",
        items: ["React", "TanStack Start", "Supabase", "Vitest"],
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
