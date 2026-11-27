/**
 * Services are offered capabilities, not certifications or credentials.
 */

export type Service = {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: "code" | "layers" | "box" | "smartphone" | "pen" | "sparkles";
  featured?: boolean;
};

export const services: Service[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Production interfaces built with React, Next.js and TypeScript — typed, component-driven and fast by default.",
    deliverables: ["Component architecture", "Design systems", "Performance budgets"],
    icon: "code",
    featured: true,
  },
  {
    id: "fullstack",
    title: "Full-Stack Web Development",
    description:
      "End-to-end product work: data modelling, API routes and the frontend that sits on top of them.",
    deliverables: ["API design", "Database modelling", "Deployment setup"],
    icon: "layers",
  },
  {
    id: "3d",
    title: "Interactive 3D Experiences",
    description:
      "WebGL scenes with Three.js and React Three Fiber — built to hold frame rate on real devices, not just a demo machine.",
    deliverables: ["Scene direction", "Shader work", "Performance profiling"],
    icon: "box",
    featured: true,
  },
  {
    id: "responsive",
    title: "Responsive Web Design",
    description:
      "Layouts that are composed for each breakpoint rather than shrunk from the desktop version.",
    deliverables: ["Mobile-first layouts", "Touch interactions", "Cross-browser QA"],
    icon: "smartphone",
  },
  {
    id: "uiux",
    title: "UI/UX Implementation",
    description:
      "Design files turned into pixel-accurate, accessible interfaces — including the motion and states they imply.",
    deliverables: ["Pixel-accurate builds", "Motion systems", "Accessibility passes"],
    icon: "pen",
  },
  {
    id: "ai",
    title: "AI-Powered Web Experiences",
    description:
      "Practical AI features and AI-assisted workflows, integrated where they genuinely improve the product.",
    deliverables: ["Prompt design", "Streaming UI", "Tooling integration"],
    icon: "sparkles",
  },
];
