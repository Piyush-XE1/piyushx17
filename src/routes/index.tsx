import { createFileRoute } from "@tanstack/react-router";

import { portfolio } from "@/data/portfolio";
import { About } from "@/components/portfolio/About";
import { Contact, SiteFooter } from "@/components/portfolio/Contact";
import { Cursor } from "@/components/portfolio/Cursor";
import { Hero } from "@/components/portfolio/Hero";
import { Intro } from "@/components/portfolio/Intro";
import { Nav } from "@/components/portfolio/Nav";
import { SmoothScroll } from "@/components/portfolio/SmoothScroll";
import { Toolkit } from "@/components/portfolio/Toolkit";
import { Work } from "@/components/portfolio/Work";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${portfolio.identity.name} — ${portfolio.identity.role}` },
      {
        name: "description",
        content:
          "Portfolio of a first-year BTech CSE student and AI enthusiast — projects, milestones, skills and contact.",
      },
      {
        property: "og:title",
        content: `${portfolio.identity.name} — ${portfolio.identity.role}`,
      },
      {
        property: "og:description",
        content: "First-year BTech CSE student. I build with AI and ship fast.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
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

      <main className="relative">
        <Hero />
        <Work />
        <About />
        <Toolkit />
        <Contact />
      </main>

      <SiteFooter />
    </>
  );
}
