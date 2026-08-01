import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { getSiteState } from "@/lib/content.functions";
import { EditorProvider } from "@/components/portfolio/EditorContext";
import { EditorBar } from "@/components/portfolio/EditorBar";
import { WorldCanvas } from "@/components/portfolio/WorldCanvas";
import { Cursor } from "@/components/portfolio/Cursor";
import { useSmoothScroll } from "@/components/portfolio/useSmoothScroll";
import {
  ContactScene,
  HeroScene,
  JourneyScene,
  ProjectsScenes,
  SkillsScene,
  VisionScene,
} from "@/components/portfolio/Sections";

export const Route = createFileRoute("/")({
  loader: () => getSiteState(),
  head: () => ({
    meta: [
      { title: "Piyush Yadav — Aspiring AI Engineer" },
      {
        name: "description",
        content:
          "A 3D world by Piyush Yadav, first-year Computer Science student and aspiring AI engineer: journey, skills, projects and vision.",
      },
      { property: "og:title", content: "Piyush Yadav — Aspiring AI Engineer" },
      {
        property: "og:description",
        content:
          "Step inside the world of a first-year CS student building products, systems, and the person behind them.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
  errorComponent: () => (
    <div className="flex min-h-screen items-center justify-center px-6 text-center">
      <p className="text-sm text-muted-foreground">Content could not load. Please refresh.</p>
    </div>
  ),
});

const SCENES = [
  { href: "#hero", label: "Origin" },
  { href: "#journey", label: "Journey" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#vision", label: "Vision" },
  { href: "#contact", label: "Contact" },
];

function Portfolio() {
  const { content, unlocked } = Route.useLoaderData();
  useSmoothScroll();

  return (
    <EditorProvider initialContent={content} initialUnlocked={unlocked}>
      <WorldCanvas />
      <Cursor />
      <Toaster
        position="top-center"
        toastOptions={{ style: { background: "var(--card)", color: "var(--foreground)" } }}
      />

      {/* scene index — no navigation bar */}
      <nav
        aria-label="Scenes"
        className="fixed top-1/2 right-6 z-40 hidden -translate-y-1/2 flex-col items-end gap-5 md:flex"
      >
        {SCENES.map((scene) => (
          <a key={scene.href} href={scene.href} className="group flex items-center gap-3">
            <span className="micro translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">
              {scene.label}
            </span>
            <span className="h-px w-5 bg-foreground/25 transition-all duration-500 group-hover:w-10 group-hover:bg-cyan" />
          </a>
        ))}
      </nav>

      <main className="relative z-10">
        <HeroScene />
        <JourneyScene />
        <SkillsScene />
        <ProjectsScenes />
        <VisionScene />
        <ContactScene />
      </main>

      <footer className="relative z-10 px-7 pt-6 pb-20 md:px-16">
        <span className="hairline-x mb-6 block" />
        <p className="micro">
          {content.hero.name} — {new Date().getFullYear()}
        </p>
      </footer>

      <EditorBar />
    </EditorProvider>
  );
}
