export const projectSlugs = [
  "gig-finder",
  "saas-dashboard",
  "brand-motion-film",
  "finance-app",
  "personal-project",
] as const;

export type ProjectSlug = (typeof projectSlugs)[number];

export interface Project {
  number: string;
  title: string;
  /** Route segment of the project's case study (/work/<slug>) */
  slug: ProjectSlug;
  disciplines: string[];
  /** Polar placement around the moon on desktop (degrees, 0 = right, CCW) */
  angle: number;
  /** Orbit radius multiplier relative to the moon radius */
  orbit: number;
  /** Moon phase glyph index (0 = new moon … 4 = full moon) shown in the mobile list */
  phase: number;
}

export const workIntro =
  "A selection of projects where strategy, design and motion come together to create meaningful experiences.";

export const projects: Project[] = [
  {
    number: "01",
    title: "Gig Finder",
    slug: "gig-finder",
    disciplines: ["UX/UI Design", "Motion Design"],
    angle: 128,
    orbit: 1.55,
    phase: 1,
  },
  {
    number: "02",
    title: "SaaS Dashboard",
    slug: "saas-dashboard",
    disciplines: ["UI Design", "Interaction Design"],
    angle: 223,
    orbit: 1.55,
    phase: 2,
  },
  {
    number: "03",
    title: "Brand Motion Film",
    slug: "brand-motion-film",
    disciplines: ["Motion Design", "Sound Design"],
    angle: 275,
    orbit: 1.45,
    phase: 4,
  },
  {
    number: "04",
    title: "Finance App",
    slug: "finance-app",
    disciplines: ["UX Design", "UI Motion"],
    angle: 330,
    orbit: 1.7,
    phase: 5,
  },
  {
    number: "05",
    title: "Personal Project",
    slug: "personal-project",
    disciplines: ["Visual Design", "Motion Exploration"],
    angle: 38,
    orbit: 1.6,
    phase: 6,
  },
];
