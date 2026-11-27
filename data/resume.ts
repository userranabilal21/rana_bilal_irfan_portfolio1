/**
 * Central resume data — the single source of truth for personal facts.
 *
 * Everything else reads from here: `data/profile.ts` derives identity and
 * contact links, the Resume page renders these entries, the PDF generator in
 * `scripts/generate-resume-pdf.ts` prints the same content, and the assistant's
 * knowledge base summarises it. Update a fact once, here.
 *
 * Rules:
 * - Only facts supplied by Rana are stated as fact.
 * - No invented employer, client, metric, grade, year or credential. Where a
 *   detail is genuinely unknown it is marked as pending instead of guessed.
 * - Skills and projects are imported from their own data files so the resume
 *   can never drift from the site.
 */

import { projects, statusLabel } from "@/data/projects";
import { skills } from "@/data/skills";

export type EducationEntry = {
  id: string;
  qualification: string;
  institution: string;
  period: string;
  status: "Completed" | "Ongoing";
  detail?: string;
};

export type TrainingEntry = {
  id: string;
  programme: string;
  provider: string;
  period: string;
  status: "Completed" | "Ongoing";
  certificate: string;
};

export type LanguageEntry = {
  name: string;
  level: string;
};

export type SkillGroup = {
  label: string;
  items: readonly string[];
};

export type ResumeProject = {
  name: string;
  status: string;
  summary: string;
  tech: readonly string[];
  href: string;
};

export type ResumeData = {
  identity: {
    fullName: string;
    shortName: string;
    title: string;
    location: string;
    email: string;
    phone: string;
    github: string;
    githubHandle: string;
    linkedin: string;
    linkedinHandle: string;
    x: string;
    xHandle: string;
    siteUrl: string;
  };
  summary: string;
  highlights: readonly string[];
  education: readonly EducationEntry[];
  training: readonly TrainingEntry[];
  languages: readonly LanguageEntry[];
  experience: readonly {
    role: string;
    context: string;
    period: string;
    detail: string;
  }[];
  skillGroups: readonly SkillGroup[];
  projects: readonly ResumeProject[];
  resumePath: string;
  resumeFileName: string;
};

const identity = {
  fullName: "Rana Muhammad Bilal Irfan",
  shortName: "Rana Bilal Irfan",
  title: "Junior Full Stack Developer | Web Developer",
  location: "Karachi, Pakistan",
  email: "userranabilal.786@gmail.com",
  phone: "+92 310 1336982",
  github: "https://github.com/userranabilal21",
  githubHandle: "userranabilal21",
  linkedin: "https://www.linkedin.com/in/rana-bilal-irfan-75887a446/",
  linkedinHandle: "rana-bilal-irfan-75887a446",
  x: "https://x.com/brm_developers",
  xHandle: "brm_developers",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ranabilalirfan.dev",
} as const;

const skillGroupOrder: { label: string; categories: string[] }[] = [
  { label: "Frontend", categories: ["frontend"] },
  { label: "Backend", categories: ["backend"] },
  { label: "Database", categories: ["database"] },
  { label: "Design & Creative", categories: ["creative"] },
  { label: "Tools", categories: ["tools"] },
];

export const resume: ResumeData = {
  identity,

  summary:
    "Junior full-stack developer and FSc Pre-Engineering student based in Karachi, building responsive web applications with React, Next.js and TypeScript on the frontend and Node.js, Express, MongoDB and PostgreSQL on the server. Completed full-stack development training at Saylani Mass IT and built FinScope, a personal finance and market intelligence platform, alongside a print-ready tax cover slip generator and this interactive 3D portfolio. Currently looking for internships and junior developer opportunities where I can keep learning in a real codebase.",

  highlights: [
    "Full-stack development training completed at Saylani Mass IT.",
    "Built and documented four personal projects, from a financial platform to print-ready business tooling.",
    "Comfortable across the stack: typed React interfaces, Express APIs and relational or document databases.",
    "Based in Karachi, Pakistan — open to remote internships and junior roles.",
  ],

  education: [
    {
      id: "fsc",
      qualification: "FSc Pre-Engineering — First Year",
      institution: "Sindh Board, Pakistan",
      period: "2026 – Present",
      status: "Ongoing",
      detail: "Currently studying.",
    },
    {
      id: "matric",
      qualification: "Matriculation (SSC)",
      institution: "Sindh Board, Pakistan",
      period: "Completed",
      status: "Completed",
      detail: "Result: 83%.",
    },
  ],

  training: [
    {
      id: "saylani",
      programme: "Full Stack Development",
      provider: "Saylani Mass IT Training",
      period: "2025",
      status: "Completed",
      certificate: "Certificate pending",
    },
  ],

  languages: [
    { name: "Urdu", level: "Fluent" },
    { name: "English", level: "Upper-Intermediate" },
  ],

  experience: [
    {
      role: "Student Developer — Personal Projects",
      context: "Self-directed",
      period: "Ongoing",
      detail:
        "Designing and building personal web applications end to end: interface, API, data model and deployment. No formal employment is claimed.",
    },
  ],

  skillGroups: skillGroupOrder.map((group) => ({
    label: group.label,
    items: skills
      .filter((skill) => group.categories.includes(skill.category))
      .map((skill) => skill.name),
  })),

  projects: projects
    .filter((project) => project.status !== "upcoming")
    .map((project) => ({
      name: project.name,
      status: statusLabel[project.status],
      summary: project.description,
      tech: project.tech,
      href: `/projects/${project.slug}`,
    })),

  resumePath: "/resume/Rana_Muhammad_Bilal_Irfan_Resume.pdf",
  resumeFileName: "Rana_Muhammad_Bilal_Irfan_Resume.pdf",
};

/** Flat ATS-friendly skill line, e.g. for the PDF's "Technical Skills". */
export const resumeSkillLine = resume.skillGroups
  .flatMap((group) => group.items)
  .filter(Boolean)
  .join(", ");
