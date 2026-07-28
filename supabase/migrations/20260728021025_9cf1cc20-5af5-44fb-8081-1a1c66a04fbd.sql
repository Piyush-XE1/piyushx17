CREATE TABLE public.site_content (
  id text PRIMARY KEY,
  data jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.site_content TO anon;
GRANT SELECT ON public.site_content TO authenticated;
GRANT ALL ON public.site_content TO service_role;

ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Site content is publicly readable"
  ON public.site_content FOR SELECT
  TO anon, authenticated
  USING (true);

INSERT INTO public.site_content (id, data) VALUES ('v1', '{
  "hero": {
    "eyebrow": "First-year BTech CSE / AI enthusiast",
    "name": "Your Name",
    "title": "Building intelligent things, one prompt at a time",
    "subtitle": "I turn ideas into working software with AI as my co-pilot. Currently in semester one, already shipping.",
    "ctaLabel": "See my work",
    "ctaHref": "#projects"
  },
  "about": {
    "heading": "About",
    "body": "I am a first-semester BTech Computer Science student with a head start: I already write code in a few languages and I use AI tooling every day to move faster than the syllabus. My focus is on shipping real, usable products instead of collecting tutorials.",
    "imageUrl": ""
  },
  "projects": {
    "heading": "Selected work",
    "items": [
      {
        "id": "p1",
        "title": "Project One",
        "description": "An AI-assisted web app built end to end. Replace this text with what it does and why it matters.",
        "tags": ["React", "AI", "Lovable"],
        "link": "",
        "imageUrl": ""
      },
      {
        "id": "p2",
        "title": "Project Two",
        "description": "A second shipped product. Describe the problem it solves and the stack behind it.",
        "tags": ["TypeScript", "Cloud"],
        "link": "",
        "imageUrl": ""
      }
    ]
  },
  "achievements": {
    "heading": "Milestones",
    "items": [
      { "id": "a1", "year": "2026", "title": "Shipped two live products", "description": "Designed, built and deployed two AI-assisted applications in my first semester." },
      { "id": "a2", "year": "2025", "title": "Started BTech CSE", "description": "Began my Computer Science degree with prior self-taught programming experience." }
    ]
  },
  "skills": {
    "heading": "Toolkit",
    "groups": [
      { "id": "s1", "label": "Languages", "items": ["Python", "JavaScript", "C"] },
      { "id": "s2", "label": "AI", "items": ["Prompt engineering", "LLM apps", "Vibe coding"] },
      { "id": "s3", "label": "CS Foundations", "items": ["Data structures", "Git", "Linux"] }
    ]
  },
  "contact": {
    "heading": "Get in touch",
    "body": "Open to internships, collaborations and anything that involves building with AI.",
    "email": "you@example.com",
    "links": [
      { "id": "l1", "label": "GitHub", "href": "https://github.com/" },
      { "id": "l2", "label": "LinkedIn", "href": "https://linkedin.com/" }
    ]
  }
}'::jsonb);