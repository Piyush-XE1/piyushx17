import { createFileRoute } from "@tanstack/react-router";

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

const SITE_URL = "https://piyushx17.vercel.app";

const shareTitle = `${portfolio.identity.name} — ${portfolio.identity.role}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: shareTitle },
      {
        name: "description",
        content:
          "Portfolio of Piyush Yadav, a Computer Science Engineering student at AKGEC building web projects through experimentation and AI-assisted development.",
      },
      {
        property: "og:title",
        content: `${portfolio.identity.name} — ${portfolio.identity.role}`,
      },
      {
        property: "og:description",
        content:
          "Computer Science Engineering student turning ideas into digital products through building, experimentation, and AI-assisted development.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: shareTitle },
      {
        property: "og:description",
        content:
          "Computer Science Engineering student turning ideas into digital products through building, experimentation, and AI-assisted development.",
      },
      { property: "og:url", content: SITE_URL },
      { property: "og:site_name", content: portfolio.identity.name },
      { property: "og:image", content: `${SITE_URL}/og.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: shareTitle },
      { name: "twitter:title", content: shareTitle },
      { name: "twitter:image", content: `${SITE_URL}/og.jpg` },
      { name: "twitter:image:alt", content: shareTitle },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
  }),
  component: Portfolio,
});

function Portfolio() {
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
