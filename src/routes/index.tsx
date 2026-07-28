import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { getSiteState } from "@/lib/content.functions";
import { EditorProvider } from "@/components/portfolio/EditorContext";
import { EditorBar } from "@/components/portfolio/EditorBar";
import { SceneCanvas } from "@/components/portfolio/SceneCanvas";
import {
  AboutSection,
  AchievementsSection,
  ContactSection,
  HeroSection,
  ProjectsSection,
  SkillsSection,
} from "@/components/portfolio/Sections";

export const Route = createFileRoute("/")({
  loader: () => getSiteState(),
  head: () => ({
    meta: [
      { title: "BTech CSE Portfolio — AI Projects, Skills & Achievements" },
      {
        name: "description",
        content:
          "A 3D portfolio of a first-year BTech CSE student and AI enthusiast: AI-built projects, milestones, skills and contact.",
      },
      { property: "og:title", content: "BTech CSE Portfolio — AI Projects & Achievements" },
      {
        property: "og:description",
        content:
          "Emerald-and-gold 3D portfolio showcasing AI-built projects, milestones and skills.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
  errorComponent: () => (
    <div className="flex min-h-screen items-center justify-center px-6 text-center">
      <p className="font-body text-sm text-muted-foreground">
        Content could not load. Please refresh.
      </p>
    </div>
  ),
});

const NAV = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Work" },
  { href: "#achievements", label: "Milestones" },
  { href: "#skills", label: "Toolkit" },
  { href: "#contact", label: "Contact" },
];

function Portfolio() {
  const { content, unlocked } = Route.useLoaderData();

  return (
    <EditorProvider initialContent={content} initialUnlocked={unlocked}>
      <SceneCanvas />
      <Toaster
        position="top-center"
        toastOptions={{ style: { background: "var(--card)", color: "var(--foreground)" } }}
      />

      <nav className="fixed top-0 right-0 left-0 z-40 hidden justify-center px-6 py-5 md:flex">
        <div className="glass-panel flex items-center gap-7 rounded-full px-7 py-2.5">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-body text-[0.65rem] tracking-[0.3em] text-muted-foreground uppercase transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      <main className="relative">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <AchievementsSection />
        <SkillsSection />
        <ContactSection />
      </main>

      <footer className="relative mx-auto max-w-5xl px-6 pt-8 pb-16">
        <div className="gold-rule mb-6" />
        <p className="font-body text-[0.65rem] tracking-[0.3em] text-muted-foreground/70 uppercase">
          {content.hero.name} — {new Date().getFullYear()}
        </p>
      </footer>

      <EditorBar />
    </EditorProvider>
  );
}
