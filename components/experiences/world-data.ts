/** The six interactive objects in the workspace and where each one leads. */

export type WorldObjectId =
  | "projects"
  | "journey"
  | "skills"
  | "about"
  | "achievements"
  | "contact";

export type WorldObjectMeta = {
  id: WorldObjectId;
  label: string;
  object: string;
  description: string;
  href: string;
  cta: string;
  accent: "lime" | "violet";
};

export const worldObjects: WorldObjectMeta[] = [
  {
    id: "projects",
    object: "Laptop",
    label: "My Projects",
    description:
      "Twelve live sites and apps — restaurant and retail pages, storefronts, tools and a 3D browser game.",
    href: "/projects",
    cta: "Open the projects",
    accent: "lime",
  },
  {
    id: "journey",
    object: "Bookshelf",
    label: "Learning Journey",
    description:
      "Matriculation, the Saylani Mass IT full-stack programme and the FSc year that runs alongside it.",
    href: "/experience",
    cta: "See the journey",
    accent: "violet",
  },
  {
    id: "skills",
    object: "Monitor",
    label: "Skills",
    description:
      "The stack in use, grouped by frontend, backend, data, creative work and tooling — no scores.",
    href: "/skills",
    cta: "View the stack",
    accent: "lime",
  },
  {
    id: "about",
    object: "Notebook",
    label: "About Me",
    description:
      "A student developer in Karachi with a product mindset and a habit of learning by shipping.",
    href: "/about",
    cta: "Read about me",
    accent: "violet",
  },
  {
    id: "achievements",
    object: "Trophy",
    label: "Achievements",
    description:
      "What has actually been completed — twelve live builds, a working 3D portfolio and the training behind them.",
    href: "/achievements",
    cta: "See achievements",
    accent: "lime",
  },
  {
    id: "contact",
    object: "Contact card",
    label: "Contact",
    description:
      "Open to internships, junior roles and freelance work. Email, phone and a contact form.",
    href: "/contact",
    cta: "Get in touch",
    accent: "violet",
  },
];

export const worldObjectMap = new Map(worldObjects.map((item) => [item.id, item]));
