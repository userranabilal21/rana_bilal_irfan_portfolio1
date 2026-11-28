/**
 * Content for the optional interactive experiences.
 *
 * Everything here is derived from facts already published on the site
 * (`data/resume.ts`, `data/experience.ts`, `data/projects.ts`). Future items are
 * explicitly labelled as goals. Nothing is scored, dated or claimed beyond what
 * the portfolio already states.
 */

import type { SkillCategoryId } from "@/data/skills";

export type ExperienceId =
  | "os"
  | "world"
  | "dna"
  | "future"
  | "universe"
  | "blueprint"
  | "secret"
  | "time"
  | "museum"
  | "journey";

export type ExperienceIcon =
  | "monitor"
  | "cube"
  | "dna"
  | "route"
  | "orbit"
  | "blueprint"
  | "door"
  | "clock"
  | "museum"
  | "compass";

export type Experience = {
  id: ExperienceId;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  icon: ExperienceIcon;
  accent: "lime" | "violet";
};

export const experiences: Experience[] = [
  {
    id: "os",
    index: "01",
    title: "Portfolio OS",
    subtitle: "A desktop for the portfolio",
    description:
      "My real portfolio content in draggable windows, with a taskbar, a launcher and a proper exit.",
    icon: "monitor",
    accent: "lime",
  },
  {
    id: "world",
    index: "02",
    title: "My Digital World",
    subtitle: "An interactive 3D desk",
    description:
      "A small developer workspace in 3D. Pick an object to jump to the part of the portfolio it belongs to.",
    icon: "cube",
    accent: "violet",
  },
  {
    id: "dna",
    index: "03",
    title: "Developer DNA",
    subtitle: "The stack, strand by strand",
    description:
      "My actual skills on a double helix. Filter by category, then read what each one is used for.",
    icon: "dna",
    accent: "lime",
  },
  {
    id: "future",
    index: "04",
    title: "Scroll Through My Future",
    subtitle: "Four chapters, clearly labelled",
    description:
      "Where I started, what I am doing now, and where I am trying to go — goals kept separate from achievements.",
    icon: "route",
    accent: "violet",
  },
  {
    id: "universe",
    index: "05",
    title: "Project Universe",
    subtitle: "Twelve live projects in orbit",
    description:
      "Every project is a planet with its real screenshot and live link. Search it, filter it or drop to a grid.",
    icon: "orbit",
    accent: "lime",
  },
  {
    id: "blueprint",
    index: "06",
    title: "Behind the Build",
    subtitle: "The blueprint view",
    description:
      "A look at how a project was planned, built and finished. Details that have not been published are marked as coming soon.",
    icon: "blueprint",
    accent: "violet",
  },
  {
    id: "secret",
    index: "07",
    title: "Secret Developer Room",
    subtitle: "Optional, and easy to leave",
    description:
      "A hidden room with genuine developer notes and a couple of experiments. No puzzle required.",
    icon: "door",
    accent: "lime",
  },
  {
    id: "time",
    index: "08",
    title: "Time Machine",
    subtitle: "Past, present, future",
    description:
      "Move a timeline between what is finished, what is happening and what is only planned.",
    icon: "clock",
    accent: "violet",
  },
  {
    id: "museum",
    index: "09",
    title: "Personal Digital Museum",
    subtitle: "Five rooms of work",
    description:
      "Projects, skills, achievements, experiments and the learning journey, presented as galleries.",
    icon: "museum",
    accent: "lime",
  },
  {
    id: "journey",
    index: "10",
    title: "Choose My Developer Journey",
    subtitle: "You pick the route",
    description:
      "Tell me what you came for and the portfolio points you at the right projects, skills and pages.",
    icon: "compass",
    accent: "violet",
  },
];

export type JourneyChapter = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  state: "Past" | "Present" | "Goal";
  body: string[];
  facts: string[];
  accent: "lime" | "violet";
};

export const journeyChapters: JourneyChapter[] = [
  {
    id: "beginning",
    index: "01",
    eyebrow: "Chapter one",
    title: "The Beginning",
    state: "Past",
    body: [
      "It started with the web itself: semantic HTML, CSS layout and plain JavaScript. Matriculation came first — an 83% result under the Sindh Board — and the science subjects taught me to work through a problem until it actually resolves.",
      "The first real build was a tax cover slip generator: a small browser tool that turns client details into a print-ready A4 document. Then came Saylani Mass IT's full-stack programme in 2025, where the frontend fundamentals turned into React, component architecture, Node and Express APIs, and MongoDB and PostgreSQL underneath.",
    ],
    facts: [
      "Matriculation — 83%, Sindh Board",
      "First build: tax cover slip generator",
      "Saylani Mass IT — Full Stack Development, 2025",
      "Certificate still pending",
    ],
    accent: "lime",
  },
  {
    id: "present",
    index: "02",
    eyebrow: "Chapter two",
    title: "The Present",
    state: "Present",
    body: [
      "I am in the first year of FSc Pre-Engineering, studying alongside development rather than pausing one for the other. Twelve sites and apps are live across Netlify and Vercel — restaurant and retail pages, storefronts, forms, a 3D browser racing game and a tax assistant.",
      "This portfolio is the thirteenth build, and the one where I push hardest on the things I want to get better at: Three.js scenes that stay inside a performance budget, typed data layers, and interaction that does not get in the way of reading.",
    ],
    facts: [
      "FSc Pre-Engineering — first year, ongoing",
      "12 live projects, each with a real URL",
      "Currently learning Three.js, performance and AI integration",
      "Open to internships and junior roles",
    ],
    accent: "violet",
  },
  {
    id: "ambitions",
    index: "03",
    eyebrow: "Chapter three",
    title: "My Ambitions",
    state: "Goal",
    body: [
      "The near-term goal is a junior full-stack role or internship inside a real product team — somewhere I can read code I did not write, review, and ship with other people.",
      "Alongside that I want to go deeper on the server: backend architecture, database design and the unglamorous parts of building software that stays up. These are goals, not completed work.",
    ],
    facts: [
      "Goal: a junior full-stack role or internship",
      "Goal: deeper backend and database engineering",
      "Goal: contribute to open source",
      "Goal: real AI integration in shipped products",
    ],
    accent: "lime",
  },
  {
    id: "future",
    index: "04",
    eyebrow: "Chapter four",
    title: "The Future",
    state: "Goal",
    body: [
      "Longer term I want to build interactive products where the interface itself is part of the value — real-time 3D, careful motion and data-heavy screens that still feel calm. The direction is full-stack engineering with a creative edge, not one or the other.",
      "Nothing on this page is a promise of a title or a date. It is the direction I am working toward, and the work above is the evidence of progress so far.",
    ],
    facts: [
      "Direction: full-stack engineering with creative 3D",
      "Direction: real-time interfaces on the web",
      "Direction: products that respect the people using them",
      "No dates or titles claimed",
    ],
    accent: "violet",
  },
];

export type FutureGoal = {
  id: string;
  title: string;
  detail: string;
  area: string;
};

export const futureGoals: FutureGoal[] = [
  {
    id: "role",
    title: "A junior full-stack role or internship",
    detail:
      "Working inside a real product team, reading and reviewing code with other developers.",
    area: "Career",
  },
  {
    id: "backend",
    title: "Deeper backend and database work",
    detail:
      "Architecture, schema design and the operational side of services that stay up.",
    area: "Engineering",
  },
  {
    id: "open-source",
    title: "Contributing to open source",
    detail:
      "Starting with the tools already in my stack, then moving into larger codebases.",
    area: "Community",
  },
  {
    id: "ai",
    title: "Shipping AI-integrated products",
    detail:
      "Using models where they genuinely help, with the product rules kept on the server.",
    area: "Product",
  },
  {
    id: "realtime",
    title: "Real-time and 3D interfaces",
    detail:
      "Interaction with genuine depth, built to a performance budget rather than as a demo.",
    area: "Creative",
  },
];

export type MuseumRoom = {
  id: "projects" | "skills" | "achievements" | "experiments" | "learning";
  title: string;
  eyebrow: string;
  description: string;
};

export const museumRooms: MuseumRoom[] = [
  {
    id: "projects",
    title: "Projects Gallery",
    eyebrow: "Room 01",
    description:
      "Twelve live builds, each with its real screenshot and the URL that opens it.",
  },
  {
    id: "skills",
    title: "Skills Gallery",
    eyebrow: "Room 02",
    description:
      "The technologies actually in use, grouped by where they sit in the stack.",
  },
  {
    id: "achievements",
    title: "Achievements Gallery",
    eyebrow: "Room 03",
    description:
      "What has actually been completed, counted from this site's own data.",
  },
  {
    id: "experiments",
    title: "Creative Experiments",
    eyebrow: "Room 04",
    description:
      "Interaction and WebGL studies built alongside the main portfolio.",
  },
  {
    id: "learning",
    title: "Learning Journey",
    eyebrow: "Room 05",
    description:
      "Milestones from Matriculation and Saylani training to FSc and live projects.",
  },
];

export type SecretNote = {
  id: string;
  title: string;
  body: string;
};

export const secretNotes: SecretNote[] = [
  {
    id: "static",
    title: "Everything lives in the data",
    body:
      "Projects, skills and the timeline come from typed files in the repository. Change a fact once and every section picks it up.",
  },
  {
    id: "links",
    title: "Every project link is real",
    body:
      "The twelve projects open their deployed sites. GitHub buttons only appear where a repository actually exists, which right now is nowhere — so the buttons are absent rather than fake.",
  },
  {
    id: "budget",
    title: "The 3D budget",
    body:
      "The workspace scene uses primitive geometry, a capped pixel ratio and no post-processing. The hero sculpture is deferred until the browser is idle. A 2D desk is always one click away.",
  },
  {
    id: "motion",
    title: "Motion is optional",
    body:
      "Every animation here checks prefers-reduced-motion. Turn it on in your OS and the letter reveal, orbits and scroll transitions settle into place without moving.",
  },
];

export type JourneyPath = {
  id: string;
  label: string;
  description: string;
  result: string;
  icon: "code" | "layers" | "sparkles" | "route" | "mail";
  sections: { label: string; href: string; hint: string }[];
  projectSlugs: string[];
  skillCategories: SkillCategoryId[];
};

export const journeyPaths: JourneyPath[] = [
  {
    id: "projects",
    label: "I want to explore your projects",
    description: "The live work, the screenshots and the routes to each site.",
    result:
      "Start with the twelve live builds. Every card opens the deployed site, and each has its own case-study page.",
    icon: "code",
    sections: [
      { label: "All projects", href: "/projects", hint: "The full showcase" },
      { label: "Project Universe", href: "/experiences", hint: "Open experience 05" },
    ],
    projectSlugs: ["spice-and-grill", "3d-highway-racing", "quote-generator"],
    skillCategories: ["frontend", "creative"],
  },
  {
    id: "skills",
    label: "I want to understand your skills",
    description: "What I actually use, grouped by where it sits in the stack.",
    result:
      "The technologies behind the work, and what each one is used for.",
    icon: "layers",
    sections: [
      { label: "Skills", href: "/skills", hint: "Grouped, never scored" },
      { label: "Developer DNA", href: "/experiences", hint: "Open experience 03" },
    ],
    projectSlugs: ["tax-guide-pakistan", "shop-luxe", "anti"],
    skillCategories: ["frontend", "backend", "database"],
  },
  {
    id: "creative",
    label: "I want to see your creative work",
    description: "3D, motion and the experiments that sit beside the main site.",
    result:
      "Three.js, React Three Fiber, GSAP and Framer Motion — used inside a performance budget, not as decoration.",
    icon: "sparkles",
    sections: [
      { label: "Creative playground", href: "/projects#playground", hint: "Interactive studies" },
      { label: "Digital Museum", href: "/experiences", hint: "Open experience 09" },
    ],
    projectSlugs: ["3d-highway-racing", "birthday-surprise", "anti"],
    skillCategories: ["creative", "interests"],
  },
  {
    id: "journey",
    label: "I want to learn about your journey",
    description: "Matriculation, Saylani, FSc and the projects in between.",
    result:
      "The timeline separates what is completed from what is ongoing, and labels future plans as goals.",
    icon: "route",
    sections: [
      { label: "Experience", href: "/experience", hint: "Education and learning" },
      { label: "Time Machine", href: "/experiences", hint: "Open experience 08" },
    ],
    projectSlugs: ["saylani-assignment", "saylani-website", "mehran-attire"],
    skillCategories: ["frontend", "tools"],
  },
  {
    id: "contact",
    label: "I want to contact you",
    description: "Email, phone and the contact form, without a middleman.",
    result:
      "Open to internships, junior roles and freelance work on responsive, full-stack web applications.",
    icon: "mail",
    sections: [
      { label: "Contact", href: "/contact", hint: "The contact form" },
      { label: "Resume", href: "/resume", hint: "The full resume" },
    ],
    projectSlugs: ["spice-and-grill", "marvi-watches", "tax-guide-pakistan"],
    skillCategories: ["frontend", "backend"],
  },
];
