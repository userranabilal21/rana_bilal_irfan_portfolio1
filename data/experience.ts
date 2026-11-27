/**
 * Education and learning journey, not employment history.
 *
 * Every entry below comes from the facts supplied for this portfolio: FSc
 * Pre-Engineering (first year, started 2026), Matriculation at 83%, and the
 * Full Stack Development programme at Saylani Mass IT. No company, job title,
 * degree or grade is claimed beyond those.
 *
 * `state` separates what is finished from what is still in progress and what is
 * only a stated goal, so the timeline never presents a plan as a completed fact.
 */

import { resume } from "@/data/resume";

export type Milestone = {
  id: string;
  phase: string;
  title: string;
  description: string;
  tags: string[];
  kind: "learning" | "project" | "focus";
  state: "completed" | "ongoing" | "upcoming";
};

export const stateLabel: Record<Milestone["state"], string> = {
  completed: "Completed",
  ongoing: "Ongoing",
  upcoming: "Upcoming goal",
};

const matric = resume.education.find((entry) => entry.id === "matric");
const fsc = resume.education.find((entry) => entry.id === "fsc");
const saylani = resume.training[0];

export const milestones: Milestone[] = [
  {
    id: "matric",
    phase: "Matriculation",
    title: "Matriculation — 83%",
    description:
      `Completed ${matric?.institution ?? "Sindh Board, Pakistan"} matriculation with an 83% result. ` +
      "The science subjects and the habit of working through problems methodically are what carried over into programming.",
    tags: ["Science", "Mathematics", "Sindh Board"],
    kind: "learning",
    state: "completed",
  },
  {
    id: "foundations",
    phase: "Foundations",
    title: "Web foundations",
    description:
      "Started with semantic HTML, modern CSS layout and JavaScript, then built the tax cover slip generator: a small browser tool that turns client details into a print-ready A4 document.",
    tags: ["HTML", "CSS", "JavaScript"],
    kind: "project",
    state: "completed",
  },
  {
    id: "saylani",
    phase: "Training",
    title: saylani ? saylani.programme : "Full Stack Development",
    description:
      `Completed the ${saylani?.provider ?? "Saylani Mass IT"} full-stack development programme: frontend fundamentals, React and component architecture, Node.js and Express APIs, and working with MongoDB and PostgreSQL. A certificate is still pending.`,
    tags: ["React", "Node.js", "Express.js", "MongoDB", "PostgreSQL"],
    kind: "learning",
    state: "completed",
  },
  {
    id: "finscope",
    phase: "Project",
    title: "FinScope — financial intelligence platform",
    description:
      "Designed and built a personal finance and market intelligence platform: financial dashboards, market information, interactive charts, paper trading and market news in one workspace.",
    tags: ["React", "TypeScript", "Express.js", "PostgreSQL"],
    kind: "project",
    state: "completed",
  },
  {
    id: "fsc",
    phase: "Education",
    title: fsc ? fsc.qualification : "FSc Pre-Engineering",
    description:
      "Currently in the first year of FSc Pre-Engineering under the Sindh Board, studied alongside web development. Coursework and personal projects run in parallel rather than one pausing the other.",
    tags: ["Pre-Engineering", "Physics", "Mathematics"],
    kind: "learning",
    state: "ongoing",
  },
  {
    id: "portfolio",
    phase: "Now",
    title: "This portfolio and ConnectNova",
    description:
      "Building an interactive 3D portfolio with Next.js, Three.js and TypeScript, and developing ConnectNova — a responsive digital platform concept whose feature set is still being defined. Learning Three.js, performance work and AI integration along the way.",
    tags: ["Next.js", "Three.js", "TypeScript"],
    kind: "focus",
    state: "ongoing",
  },
  {
    id: "goals",
    phase: "Next",
    title: "Stated goals",
    description:
      "Goals, not achievements: a junior full-stack role or internship, deeper backend and database work, shipping ConnectNova, and contributing to open-source projects.",
    tags: ["Internship", "Backend", "Open Source"],
    kind: "focus",
    state: "upcoming",
  },
];
