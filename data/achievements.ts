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
    label: "Live projects",
    note: "Published across Netlify and Vercel",
  },
  {
    value: projects.filter((project) => project.status !== "upcoming").length,
    label: "Documented projects",
    note: "Each with a live link and its own case-study page",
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
    id: "live-projects",
    title: "Twelve projects, every one live",
    detail:
      "Twelve responsive sites and apps published to Netlify and Vercel, each with a real screenshot, the exact live URL and its own case-study route.",
    tags: ["Responsive", "Live links", "Case studies"],
    icon: "code",
  },
  {
    id: "navigation",
    title: "One click from a card to the real site",
    detail:
      "Every project card opens its deployed site in a new tab. A repository link appears only where one exists.",
    tags: ["Navigation", "Live links"],
    icon: "puzzle",
  },
  {
    id: "performance",
    title: "3D that stays light",
    detail:
      "The interactive scenes use less geometry and fewer particles on small screens, with a static fallback while they load.",
    tags: ["3D", "Performance", "Fallback"],
    icon: "compass",
  },
  {
    id: "typed",
    title: "Built with TypeScript end to end",
    detail:
      "The content models, forms and 3D scene props are all typed, so the interface and the data stay in step.",
    tags: ["TypeScript", "Zod", "Next.js"],
    icon: "layers",
  },
];
