/**
 * Frequently asked questions.
 *
 * Every answer is limited to verified facts about Rana and what this project
 * actually contains — no invented employers, clients, certifications, prices or
 * statistics.
 */

import { resume } from "@/data/resume";

export type FaqItem = {
  id: string;
  question: string;
  /** Paragraphs, rendered in order. */
  answer: string[];
};

export const faqs: FaqItem[] = [
  {
    id: "who",
    question: "Who is Rana Muhammad Bilal Irfan?",
    answer: [
      "Rana Muhammad Bilal Irfan is a junior full-stack developer and web developer based in Karachi, Pakistan. He is currently in the first year of FSc Pre-Engineering and builds modern, responsive web applications — typed React and Next.js interfaces on the frontend, Node.js and Express with MongoDB or PostgreSQL behind them.",
      "He completed full-stack development training at Saylani Mass IT in 2025 and is now looking for an internship or junior developer role.",
    ],
  },
  {
    id: "education",
    question: "What is your educational background?",
    answer: [
      "FSc Pre-Engineering (First Year) under the Sindh Board, started in 2026 and currently in progress. Matriculation was completed with an 83% result.",
      "Web development is studied alongside FSc through Saylani Mass IT and self-directed project work, not instead of it.",
    ],
  },
  {
    id: "training",
    question: "What training have you completed?",
    answer: [
      "The Full Stack Development programme at Saylani Mass IT, completed in 2025. The certificate is still pending, so it is listed as pending rather than as a completed credential.",
      "The programme covered frontend fundamentals, React, Node.js and Express APIs, and working with MongoDB and PostgreSQL.",
    ],
  },
  {
    id: "technologies",
    question: "What technologies do you work with?",
    answer: [
      "Frontend: HTML, CSS, JavaScript, TypeScript, React, Next.js and Tailwind CSS. Backend: Node.js, Express.js and Java. Databases: MongoDB and PostgreSQL. Design and creative: Figma and Three.js.",
      "The Skills page lists each technology with what it is used for, and links the projects where it appears.",
    ],
  },
  {
    id: "projects",
    question: "What projects have you built?",
    answer: [
      "Four projects are documented here: FinScope (completed), ConnectNova (in progress), the Tax Cover Slip Generator (completed) and this 3D developer portfolio (in development).",
      "Each has a case study covering the overview, problem, solution, stack, features and challenges — with real screenshots where they exist.",
    ],
  },
  {
    id: "finscope",
    question: "What is FinScope?",
    answer: [
      "FinScope is a completed personal finance and market intelligence platform. It brings financial dashboards, market information, interactive charts, financial analytics, market news, paper trading and portfolio views into one workspace.",
      "The views share one data model, so a position, its analytics and the market context behind it stay consistent wherever they appear.",
    ],
  },
  {
    id: "connectnova",
    question: "What is ConnectNova?",
    answer: [
      "ConnectNova is a web and Android-oriented digital platform concept that is still in progress. The focus is a modern, responsive, user-friendly frontend, with business-oriented functionality planned as the product takes shape.",
      "Its finished feature list and final stack are not published yet. They are shown as pending rather than guessed, and the case study fills in as the work ships.",
    ],
  },
  {
    id: "experience",
    question: "Do you have professional experience?",
    answer: [
      "No formal employment is claimed. The experience listed is student developer work on personal projects — designing, building and documenting web applications end to end.",
      "The resume states this plainly rather than presenting study or personal projects as commercial experience.",
    ],
  },
  {
    id: "work",
    question: "Are you available for freelance work?",
    answer: [
      "Yes — internships, junior roles and freelance work on responsive websites and full-stack web applications. Pricing is quoted per project based on pages, features, integrations and timeline; no fixed packages or prices are published, and no delivery date is promised before the scope is agreed.",
      "The contact page has the form, email and phone number.",
    ],
  },
  {
    id: "contact",
    question: "How can someone contact you or get the resume?",
    answer: [
      `Email ${resume.identity.email} or call ${resume.identity.phone}. GitHub, LinkedIn and X are linked in the footer and on the contact page.`,
      "The resume is at /resume, with a one-page ATS-friendly PDF generated from the same verified data and a direct download button.",
    ],
  },
];
