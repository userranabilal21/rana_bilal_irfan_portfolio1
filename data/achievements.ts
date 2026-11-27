/**
 * Achievements shown in the "Achievements" section.
 *
 * Every number is counted from this project's own data files, so nothing is
 * overstated. No credential is claimed anywhere on the site.
 */

import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { milestones } from "@/data/experience";

export type AchievementStat = {
  value: number;
  suffix?: string;
  label: string;
  note: string;
};

export type Accomplishment = {
  id: string;
  title: string;
  detail: string;
  tags: string[];
  icon: "code" | "compass" | "puzzle" | "layers";
};

export const achievementStats: AchievementStat[] = [
  {
    value: projects.filter((project) => project.status === "completed").length,
    label: "Completed projects",
    note: "FinScope and the tax cover slip generator",
  },
  {
    value: projects.filter((project) => project.status !== "upcoming").length,
    label: "Documented projects",
    note: "Completed and in-development work, each with a case study",
  },
  {
    value: skills.length,
    label: "Technologies in use",
    note: "Frontend, backend, data, creative and tooling",
  },
  {
    value: milestones.length,
    label: "Journey milestones",
    note: "From Matriculation and Saylani training to FSc and projects",
  },
];

export const accomplishments: Accomplishment[] = [
  {
    id: "finscope",
    title: "FinScope: one model, many financial views",
    detail:
      "A full-stack platform where dashboards, charts, market news, analytics and paper trading share one model, so a position and the market context behind it can be read in the same place.",
    tags: ["React", "TypeScript", "PostgreSQL"],
    icon: "code",
  },
  {
    id: "print",
    title: "A print layout that matches the preview",
    detail:
      "The tax cover slip generator produces A4 documents from browser state with print-specific CSS, so client details land on paper exactly where the preview put them.",
    tags: ["HTML", "CSS", "Print"],
    icon: "puzzle",
  },
  {
    id: "performance",
    title: "WebGL on a performance budget",
    detail:
      "Every canvas in this portfolio caps device pixel ratio, reduces geometry detail and particle counts on small screens, and is code-split behind Suspense with a static fallback.",
    tags: ["Three.js", "R3F", "Suspense"],
    icon: "compass",
  },
  {
    id: "typed",
    title: "Typed from data layer to interface",
    detail:
      "Content models, form schemas, 3D scene props and animation hooks are all typed. The production build runs a full TypeScript check with strict mode enabled.",
    tags: ["TypeScript", "Zod", "Next.js"],
    icon: "layers",
  },
];
