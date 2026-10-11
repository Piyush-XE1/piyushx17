import { createFileRoute } from "@tanstack/react-router";
import { portfolio } from "@/data/portfolio";
import { AmbientBackground } from "@/components/site/background";
import { ScrollProgress } from "@/components/site/motion";
import { Nav } from "@/components/site/nav";
import {
  About,
  Contact,
  Footer,
  Hero,
  Marquee,
  Milestones,
  Skills,
  Work,
} from "@/components/site/sections";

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
        content: "Piyush’s personal portfolio — selected projects, a growing toolkit, and a journey from curiosity to working software.",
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
      <AmbientBackground />
      <ScrollProgress />
      <Nav />

      <main className="relative">
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Milestones />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
