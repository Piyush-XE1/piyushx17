import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

import { portfolio } from "@/data/portfolio";
import { About } from "@/components/portfolio/About";
import { Contact, SiteFooter } from "@/components/portfolio/Contact";
import { Controls } from "@/components/portfolio/Controls";
import { Cursor } from "@/components/portfolio/Cursor";
import { Hero } from "@/components/portfolio/Hero";
import { Intro } from "@/components/portfolio/Intro";
import { Marquee } from "@/components/portfolio/Marquee";
import { Milestones } from "@/components/portfolio/Milestones";
import { Nav } from "@/components/portfolio/Nav";
import { SmoothScroll } from "@/components/portfolio/SmoothScroll";
import { Toolkit } from "@/components/portfolio/Toolkit";
import { Work } from "@/components/portfolio/Work";
import { sayHello } from "@/lib/hello";

const SITE_URL = "https://piyushx17.vercel.app";

const shareTitle = `${portfolio.identity.name} · ${portfolio.identity.role}`;

const description =
  "Piyush Yadav is a first-year Computer Science student at AKGEC in Ghaziabad. He builds web products end to end, and six of them are on this page.";

const shareDescription =
  "First-year CSE student at AKGEC, Ghaziabad. Six projects built end to end, from a blood donation platform to a Himalayan travel site.";

/** schema.org Person, so search engines can tie the page to its profiles. */
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolio.identity.name,
  url: SITE_URL,
  image: `${SITE_URL}/og.jpg`,
  jobTitle: "Student Developer",
  description,
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Ajay Kumar Garg Engineering College (AKGEC)",
  },
  sameAs: [
    ...portfolio.contact.links.map((link) => link.href),
    ...portfolio.toolkit.practice.map((link) => link.href),
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: shareTitle },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:title", content: shareTitle },
      { property: "og:description", content: shareDescription },
      { property: "og:url", content: SITE_URL },
      { property: "og:site_name", content: portfolio.identity.name },
      { property: "og:locale", content: "en_IN" },
      { property: "og:image", content: `${SITE_URL}/og.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: shareTitle },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: shareTitle },
      { name: "twitter:description", content: shareDescription },
      { name: "twitter:image", content: `${SITE_URL}/og.jpg` },
      { name: "twitter:image:alt", content: shareTitle },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personSchema) }],
  }),
  component: Portfolio,
});

function Portfolio() {
  useEffect(() => sayHello(), []);

  return (
    <>
      <SmoothScroll />
      <Cursor />
      <Intro />
      <div className="grain" aria-hidden="true" />
      <Nav />
      <Controls />

      <main id="main" className="relative">
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Milestones />
        <Toolkit />
        <Contact />
      </main>

      <SiteFooter />
    </>
  );
}
