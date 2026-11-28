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
      "The Skills page lists each technology with what it is used for.",
    ],
  },
  {
    id: "projects",
    question: "What projects have you built?",
    answer: [
      "Twelve live projects are collected here: Spice & Grill, Quote Generator, Shop Luxe, Saylani Assignment, Saylani Form, Saylani Website, Mehran Attire, Anti, 3D Highway Racing, Marvi Watches, Birthday Surprise and Tax Guide Pakistan.",
      "Each one links to its live site and has its own case-study page.",
    ],
  },
  {
    id: "experience",
    question: "Do you have professional experience?",
    answer: [
      "No formal employment is claimed. The experience listed is student developer work on personal projects — designing, building and documenting web applications end to end.",
      "The resume is clear that this is student work, not commercial employment.",
    ],
  },
  {
    id: "work",
    question: "Are you available for freelance work?",
    answer: [
      "Yes — internships, junior roles and freelance work on responsive websites and full-stack web applications. Starting ranges for common website types are listed on the Services page; every project is quoted individually once the scope is agreed.",
      "The contact page has the form, email and phone number.",
    ],
  },
  {
    id: "contact",
    question: "How can someone contact you or get the resume?",
    answer: [
      `Email ${resume.identity.email} or call ${resume.identity.phone}. All social links are in the footer and on the contact page.`,
      "The resume is at /resume, with a one-page ATS-friendly PDF generated from the same verified data and a direct download button.",
    ],
  },
];
