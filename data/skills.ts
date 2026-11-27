/**
 * Skills are grouped, never scored. No proficiency percentages, years of
 * experience or ratings are shown — only the tool, an icon and what it is for.
 */

export type SkillCategoryId =
  | "frontend"
  | "backend"
  | "database"
  | "creative"
  | "tools"
  | "interests";

export type SkillIcon =
  | "fileCode"
  | "blocks"
  | "braces"
  | "atom"
  | "triangle"
  | "wind"
  | "hexagon"
  | "server"
  | "coffee"
  | "network"
  | "leaf"
  | "database"
  | "shapes"
  | "boxes"
  | "film"
  | "sparkles"
  | "pen"
  | "gitBranch"
  | "github"
  | "terminal"
  | "send"
  | "brain"
  | "cpu"
  | "smartphone"
  | "workflow"
  | "wallet";

export type Skill = {
  name: string;
  category: SkillCategoryId;
  note: string;
  icon: SkillIcon;
  /** Brand-ish accent used for the icon tile and hover light. */
  color: string;
};

export type SkillCategory = {
  id: SkillCategoryId | "all";
  label: string;
  short: string;
};

export const skillCategories: SkillCategory[] = [
  { id: "all", label: "All technologies", short: "All" },
  { id: "frontend", label: "Frontend development", short: "Frontend" },
  { id: "backend", label: "Backend development", short: "Backend" },
  { id: "database", label: "Databases & data", short: "Database" },
  { id: "creative", label: "3D & creative", short: "Creative" },
  { id: "tools", label: "Tools", short: "Tools" },
  { id: "interests", label: "Interests", short: "Interests" },
];

export const skills: Skill[] = [
  {
    name: "HTML5",
    category: "frontend",
    note: "Semantic, accessible document structure.",
    icon: "fileCode",
    color: "#E34F26",
  },
  {
    name: "CSS3",
    category: "frontend",
    note: "Layout, typography and responsive systems.",
    icon: "blocks",
    color: "#2E9FE8",
  },
  {
    name: "JavaScript",
    category: "frontend",
    note: "The language everything else compiles to.",
    icon: "braces",
    color: "#F7DF1E",
  },
  {
    name: "TypeScript",
    category: "frontend",
    note: "Typed application and component code.",
    icon: "braces",
    color: "#3B82F6",
  },
  {
    name: "React.js",
    category: "frontend",
    note: "Component architecture and interface state.",
    icon: "atom",
    color: "#61DAFB",
  },
  {
    name: "Next.js",
    category: "frontend",
    note: "App Router, rendering and routing.",
    icon: "triangle",
    color: "#F5F5F0",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    note: "Design tokens and utility styling.",
    icon: "wind",
    color: "#38BDF8",
  },
  {
    name: "Node.js",
    category: "backend",
    note: "Server-side JavaScript and tooling.",
    icon: "hexagon",
    color: "#7AC74F",
  },
  {
    name: "Express.js",
    category: "backend",
    note: "Small, explicit HTTP APIs.",
    icon: "server",
    color: "#F5F5F0",
  },
  {
    name: "Java",
    category: "backend",
    note: "Object-oriented fundamentals and DSA.",
    icon: "coffee",
    color: "#F89820",
  },
  {
    name: "REST APIs",
    category: "backend",
    note: "Resource design, validation and error contracts.",
    icon: "network",
    color: "#C5FF45",
  },

  {
    name: "MongoDB",
    category: "database",
    note: "Document data modelling.",
    icon: "leaf",
    color: "#47A248",
  },
  {
    name: "PostgreSQL",
    category: "database",
    note: "Relational schema design and queries.",
    icon: "database",
    color: "#60A5FA",
  },
  {
    name: "Three.js",
    category: "creative",
    note: "Real-time 3D in the browser.",
    icon: "boxes",
    color: "#C5FF45",
  },
  {
    name: "React Three Fiber",
    category: "creative",
    note: "Declarative Three.js scenes.",
    icon: "blocks",
    color: "#8B5CF6",
  },
  {
    name: "React Three Drei",
    category: "creative",
    note: "Scene helpers, controls and materials.",
    icon: "shapes",
    color: "#A78BFA",
  },
  {
    name: "GSAP",
    category: "creative",
    note: "Timeline and scroll choreography.",
    icon: "film",
    color: "#88CE02",
  },
  {
    name: "Framer Motion",
    category: "creative",
    note: "Layout and interface animation.",
    icon: "sparkles",
    color: "#E879F9",
  },
  {
    name: "Figma",
    category: "creative",
    note: "Interface and visual design.",
    icon: "pen",
    color: "#F24E1E",
  },

  {
    name: "Git",
    category: "tools",
    note: "Version control and branching.",
    icon: "gitBranch",
    color: "#F05032",
  },
  {
    name: "GitHub",
    category: "tools",
    note: "Collaboration and code review.",
    icon: "github",
    color: "#F5F5F0",
  },
  {
    name: "VS Code",
    category: "tools",
    note: "Primary editor and debugger.",
    icon: "terminal",
    color: "#3B9FE0",
  },
  {
    name: "Postman",
    category: "tools",
    note: "API testing and request collections.",
    icon: "send",
    color: "#FF6C37",
  },

  {
    name: "Artificial Intelligence",
    category: "interests",
    note: "Applied AI, prompting and evaluation.",
    icon: "brain",
    color: "#C5FF45",
  },
  {
    name: "AI Integration",
    category: "interests",
    note: "Bringing model output into real products.",
    icon: "cpu",
    color: "#A78BFA",
  },
  {
    name: "Responsive Web Design",
    category: "interests",
    note: "Layouts composed for every breakpoint.",
    icon: "smartphone",
    color: "#7DD3FC",
  },
  {
    name: "Full-Stack Architecture",
    category: "interests",
    note: "Client, server and data boundaries.",
    icon: "workflow",
    color: "#F5F5F0",
  },
  {
    name: "Financial Technology",
    category: "interests",
    note: "Market data, analytics and money UX.",
    icon: "wallet",
    color: "#FBBF24",
  },
];

export const categoryAccent: Record<SkillCategoryId, string> = {
  frontend: "#C5FF45",
  backend: "#F5F5F0",
  database: "#60A5FA",
  creative: "#A78BFA",
  tools: "#7DD3FC",
  interests: "#FBBF24",
};

export const categoryLabel: Record<SkillCategoryId, string> = {
  frontend: "Frontend",
  backend: "Backend",
  database: "Database",
  creative: "3D & Creative",
  tools: "Tools",
  interests: "Interests",
};
