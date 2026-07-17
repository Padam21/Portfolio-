export interface Discipline {
  label: string;
  description: string;
  /** Position on the About ring (degrees, 0 = right, CCW) */
  angle: number;
}

export const aboutBio = [
  "I create thoughtful digital experiences through motion, interaction, and visual design.",
  "Driven by curiosity, I explore the relationship between design systems, psychology, and storytelling to craft experiences that feel simple, intentional, and memorable.",
];

export const disciplines: Discipline[] = [
  {
    label: "Motion Design",
    description: "Bringing ideas to life through movement.",
    angle: 97,
  },
  {
    label: "Visual Design",
    description: "Crafting visuals that communicate with purpose.",
    angle: 44,
  },
  {
    label: "Psychology of Design",
    description: "Understanding behavior to design better experiences.",
    angle: 355,
  },
  {
    label: "Storytelling",
    description: "Turning complex ideas into meaningful stories.",
    angle: 305,
  },
  {
    label: "Creative Exploration",
    description:
      "Always learning, experimenting, and exploring new possibilities.",
    angle: 258,
  },
  {
    label: "Systems Thinking",
    description: "Building design systems that create consistency and scale.",
    angle: 222,
  },
  {
    label: "UX / UI Design",
    description: "Designing interfaces that feel intuitive and clear.",
    angle: 140,
  },
];
