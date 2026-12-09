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

/** The three paragraphs of the About section, each with its own job. */
export type AboutCopy = {
  /** Short hero bio. Never derived from the About paragraphs. */
  intro: string;
  /** What he actually builds, in plain terms. */
  work: string;
  /** What he is aiming at, and what he is like to work with. */
  aim: string;
};

export type LogEntry = {
  year: string;
  title: string;
  detail: string;
};

/** A draggable paper sticker on the hero's pinboard (desktop only). */
export type Sticker = {
  text: string;
  /** Paper colour, mapped to a class in styles.refresh.css. */
  tone: "acid" | "coral" | "signal" | "ink" | "paper";
  /** Starting spot, as percentages of the space beside the hero statement. */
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
    eyebrow: "Computer Science student · Coding since 2021, building products since 2026",
    line: "I build small products end to end, and I *put them online* instead of letting them sit in a folder.",
    bio: "I'm a first-year CSE student at AKGEC, mostly self-taught. I got into this because writing a program that does something felt like a small magic trick. Still does.",
    stickers: [
      { text: "Ships > starts", tone: "acid", left: 50, top: 8, rotate: -7 },
      { text: "Hello ✳", tone: "coral", left: 66, top: 22, rotate: 9, round: true },
      { text: "Learns in public", tone: "ink", left: 49, top: 58, rotate: 4 },
      { text: "Made in Gorakhpur", tone: "paper", left: 74, top: 72, rotate: -5 },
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
    paragraphs: {
      intro:
        "Most of what I know came from building things badly first and then fixing them. I don't have a list of certificates. I have six projects, *a few of which people actually use.*",
      work: "I work mostly in React and TypeScript, and I've been getting more comfortable on the server side: databases, logins, permissions, and tests that tell me when I've broken something. Heal Connect is where most of that happened. The hard part was never the interface. It was making sure a home address *could not leak.*",
      aim: "I'm still early. My plan for the next two years is to keep shipping, get properly good at data structures, and find an internship where I can learn from people who have been *doing this longer than I have.*",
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
          title: "Wrote my first program",
          detail:
            "A hello-world in Java, the summer before class 9. I had no computer and nobody to ask, so I read what I could on a phone and copied code until I understood it. That was the whole start.",
        },
        {
          year: "2023",
          title: "Started actually learning",
          detail:
            "After the class 10 boards I worked through Python and C++ on my own. Shell scripting I tried and quietly gave up on. First time I understood that code could be written in more than one way to do the same thing.",
        },
        {
          year: "2024",
          title: "Built something I could show",
          detail:
            "Made a Snake game in Python. Started looking at data structures around the same time and bounced off them. I was practising on a phone, which is not a good way to learn either of those.",
        },
        {
          year: "2025",
          title: "Stopped for a year",
          detail:
            "I took a drop year for JEE and put the keyboard away. That was the deal I made with myself: one goal, nothing else. I do not regret it, but I did lose a lot of ground.",
        },
        {
          year: "2026",
          title: "Picked it back up",
          detail:
            "Started CSE at AKGEC in August. Before that, in July, I began building again with AI tools doing a lot of the heavy lifting. Six projects later, this is the first year I have felt like I am getting somewhere.",
        },
      ] satisfies LogEntry[],
    },
  },

  work: {
    label: "02 / Selected work",
    note: "Live projects, experiments and prototypes",
    heading: "Ideas into *software.*",
    intro:
      "Six things I've built. Two are used by people who aren't me. The other four taught me something and are labelled as what they are.",
    projects: [
      {
        art: "02",
        title: "The Wandering Nomads",
        year: "2026",
        stage: "Live website",
        description:
          "A travel site for a small-group Himalayan tour operator. Trip pages, a departures board you can filter by price and place, and a WhatsApp link on every page, because that is how this company actually takes bookings. It runs on its own domain.",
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
          "A planning app I built because I kept losing track of what I was supposed to be learning. Roadmaps, side projects and habits in one screen, so a plan stops being a note buried in my phone.",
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
          "A marketplace for hiring photographers and reel makers. You pick the occasion, city, date and budget and get people who fit. Creators list their packages and availability. Payment sits with the platform until you approve the quote, which is the part of these marketplaces that usually goes wrong.",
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
          "A rough idea I sketched out and haven't built properly yet. Students usually only hear about the fests and hackathons happening inside their own college. This would collect what other campuses are running.",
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
          "An experiment in practising speaking. I wanted to know whether a page could get someone to actually rehearse out loud rather than just read advice about it. Still the least finished thing here.",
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
          "A platform for matching blood and platelet donors with people who need them. Donors keep a private profile and see nearby requests ranked by blood group, distance and urgency. Requesters never publish an address, a phone number or a medical document, because those belong in a hospital, not on a website. The software never decides who can donate. That stays with clinicians and licensed blood banks.",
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
    body: "I'm looking for an internship, or honestly just a conversation with someone who builds things. If you have a problem that a keen first-year could help with, or you want to talk about something you're making, my inbox is open. I answer everything.",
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
