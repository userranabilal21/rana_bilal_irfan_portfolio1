/**
 * Real project content.
 *
 * Only details supplied by Rana Bilal Irfan are stated as fact. Fields that are
 * still unknown stay `null` or empty and the UI renders an explicit
 * "not added yet" state instead of inventing a URL, a feature or a stack.
 *
 * Screenshots: `images` points at files in /public/projects. Drop a real
 * screenshot in that folder and add its path here — the showcase, card and
 * case-study modal pick it up automatically.
 *
 * The fifth entry is deliberately an upcoming, experimental slot. It is not
 * presented as a shipped project anywhere in the interface.
 */

export type ProjectStatus = "completed" | "in-progress" | "upcoming";

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  challenges: string[];
  tech: string[];
  /** Preview images in /public/projects, in display order. Empty renders a built-in preview. */
  images: string[];
  liveUrl: string | null;
  repoUrl: string | null;
  status: ProjectStatus;
  /** Layout weight if a project is ever shown in a grid again. */
  size: "feature" | "wide" | "tall" | "standard";
  accent: "lime" | "violet";
  /** Shown in the case study when some details are intentionally still missing. */
  pendingDetails?: string;
};

export const statusLabel: Record<ProjectStatus, string> = {
  completed: "Completed",
  "in-progress": "In development",
  upcoming: "Upcoming",
};

export const projects: Project[] = [
  {
    slug: "finscope",
    name: "FinScope",
    category: "Financial Technology",
    description:
      "A personal finance and market intelligence platform: financial dashboards, market information, analytics, interactive charts and paper trading in one workspace.",
    overview:
      "FinScope is a personal finance and market intelligence web application that brings financial tracking, market information, analytics, charts and paper trading into one workspace. The interface pairs dense financial data with a calm, readable layout so a portfolio and the market context behind it can be read together.",
    problem:
      "Personal finance lives across broker apps, spreadsheets, calculators and news feeds. Each one uses its own layout and vocabulary, so answering a simple question — how is this position actually doing, and why — means stitching several tools together by hand.",
    solution:
      "A single dashboard with a shared data model: portfolio positions, market quotes, charts and news all reference the same instruments, so performance and market context stay consistent wherever they appear.",
    features: [
      "Financial dashboard with portfolio summaries",
      "Market information across tracked instruments",
      "Interactive charts",
      "Market news",
      "Financial analytics",
      "Paper trading",
      "Portfolio-related views",
    ],
    challenges: [
      "Financial screens carry a lot of numbers; grouping them into a readable hierarchy without hiding the comparison was the main design problem.",
      "Portfolio, analytics and paper-trading views all derive from the same positions, so the calculations live in one place rather than being repeated per screen.",
      "Dense tables and charts have to stay legible on a phone without removing the data the user came for.",
    ],
    tech: ["React", "TypeScript", "Express.js", "PostgreSQL"],
    images: ["/projects/finscope.jpg"],
    liveUrl: null,
    repoUrl: null,
    status: "completed",
    size: "feature",
    accent: "lime",
  },
  {
    slug: "connectnova",
    name: "ConnectNova",
    category: "Web Application",
    description:
      "A web and Android-oriented digital platform concept: a modern, responsive frontend experience with room for business features as the product takes shape.",
    overview:
      "ConnectNova is a digital platform concept aimed at web and Android, built around a modern frontend experience, a responsive interface and a user-friendly flow. Business-oriented functionality is planned rather than finished, so this case study only describes what is in progress — no completed feature is claimed.",
    problem:
      "A new web product has to earn trust quickly: the interface needs a clear hierarchy, the architecture has to survive growth, and the first version cannot become a dead end.",
    solution:
      "The project is organised around a structured application architecture with reusable interface patterns, so new functionality can be added without reworking the shell that holds it.",
    features: [],
    challenges: [],
    tech: [],
    images: ["/projects/connectnova.jpg"],
    liveUrl: null,
    repoUrl: null,
    status: "in-progress",
    size: "tall",
    accent: "violet",
    pendingDetails:
      "ConnectNova is in progress: its page list, finished features and final stack are still being defined, so they are left empty on purpose rather than guessed. Add them in data/projects.ts as they ship and this case study fills in.",
  },
  {
    slug: "tax-cover-slip-generator",
    name: "Tax Cover Slip Generator",
    category: "Productivity Software",
    description:
      "A printable A4 tax cover slip generator built with HTML, CSS and JavaScript — client details in, print-ready documents out.",
    overview:
      "A small, focused piece of business software: enter client details once, keep several clients side by side, and print a clean A4 cover slip for each one. No account, no backend — just the form, the data and the printed page.",
    problem:
      "Tax cover slips are usually prepared by hand in a word processor. Repeating client names, addresses and tax years for every file is slow, and the printed page drifts every time the content changes.",
    solution:
      "A single form with repeatable client entries, a live A4 preview and print-specific CSS so the document that leaves the printer matches the preview. Client data stays in the browser session.",
    features: [
      "Client name field",
      "Address field",
      "Mobile number field",
      "Tax year field",
      "Multiple client entries in one session",
      "Automatic A4 page layout",
      "Print-ready documents",
    ],
    challenges: [
      "Making the on-screen preview and the printed A4 page agree — millimetre-level spacing, page margins and print colour handling are all handled in CSS.",
      "Keeping repeated entries aligned and page-broken correctly while staying framework-free.",
      "Long addresses and names that overflow a fixed line without breaking the printed layout.",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    images: [],
    liveUrl: null,
    repoUrl: null,
    status: "completed",
    size: "standard",
    accent: "lime",
  },
  {
    slug: "developer-portfolio",
    name: "3D Developer Portfolio",
    category: "Creative Development",
    description:
      "An immersive interactive portfolio built with Next.js, Three.js, React Three Fiber and TypeScript — real-time WebGL around an editorial layout.",
    overview:
      "A personal portfolio that treats the browser as a rendering surface: a WebGL hero sculpture, a 3D technology constellation, an interactive geometry playground and a globe, all around an editorial layout built for large screens without abandoning small ones.",
    problem:
      "Most developer portfolios reduce a person to a stack list and a grid of screenshots, leaving no sense of how they think or what they care about.",
    solution:
      "One strong accent colour, hand-built 3D scenes that respond to the pointer, and motion that stays out of the content's way. Every canvas is code-split, capped in pixel ratio and optional for reduced-motion visitors.",
    features: [
      "Interactive Three.js hero sculpture with pointer parallax",
      "3D technology constellation with hover details",
      "Pinned, scroll-driven project showcase",
      "Drag-to-orbit geometry playground with swappable materials",
      "Case-study modals for every project",
      "Contact form validated in the browser and on the server",
      "Reduced-motion and keyboard paths across the whole site",
    ],
    challenges: [
      "Keeping five WebGL contexts inside a frame budget by capping device pixel ratio and reducing geometry detail on small screens.",
      "Choreographing a pinned GSAP sequence that still falls back to a plain vertical stack on touch devices and for reduced-motion visitors.",
      "Making every scroll and pointer animation optional through a single reduced-motion path across CSS, GSAP and Framer Motion.",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Three.js",
      "React Three Fiber",
      "Tailwind CSS",
      "GSAP",
      "Framer Motion",
    ],
    images: ["/projects/portfolio.jpg"],
    liveUrl: null,
    repoUrl: null,
    status: "in-progress",
    size: "wide",
    accent: "violet",
  },
  {
    slug: "future-projects",
    name: "Future Projects",
    category: "Experimental Development",
    description:
      "A reserved slot for the next experiments — new products, new stacks and new ideas, shown here honestly as upcoming rather than shipped.",
    overview:
      "This slide is intentionally a placeholder. It reserves the fifth position in the showcase so the presentation grows with the portfolio instead of being rebuilt each time a project ships. Nothing on this slide is presented as a completed product.",
    problem:
      "A portfolio that only shows finished work stops describing what someone is currently exploring, and adding a new full-screen slide every time is unnecessary friction.",
    solution:
      "Keep one clearly-labelled experimental slot in the showcase. When the next build is ready, its features, stack and screenshots are added in one data file and the slot becomes a full case study.",
    features: [],
    challenges: [],
    tech: [],
    images: [],
    liveUrl: null,
    repoUrl: null,
    status: "upcoming",
    size: "standard",
    accent: "violet",
    pendingDetails:
      "Upcoming, experimental slot: this project is not built yet, so no feature list or stack is claimed. Add the real details in data/projects.ts when it ships and it becomes a complete case study.",
  },
];

export const projectSlugAliases: Record<string, string> = {
  "tax-cover-slip": "tax-cover-slip-generator",
  "3d-portfolio": "developer-portfolio",
};

export const projectPreferredPath: Record<string, string> = {
  "tax-cover-slip-generator": "/projects/tax-cover-slip",
  "developer-portfolio": "/projects/3d-portfolio",
};

export function getProjectHref(slug: string): string {
  return projectPreferredPath[slug] ?? `/projects/${slug}`;
}

export function getProjectBySlug(slug: string): Project | undefined {
  const canonical = projectSlugAliases[slug] ?? slug;
  return projects.find((project) => project.slug === canonical);
}
