import { profile } from "@/data/profile";
import { resume } from "@/data/resume";

/**
 * Site copy. Identity, contact details and education come from `data/resume.ts`
 * through `data/profile.ts`. Edit the copy here; never invent metrics,
 * employers or credentials.
 */

export type Pillar = {
  index: string;
  title: string;
  description: string;
  icon: "sparkles" | "layers" | "puzzle" | "compass";
};

export type Stat = {
  value: string;
  label: string;
};

export const personal = {
  name: profile.fullName,
  initials: profile.initials,
  role: profile.professionalTitle,
  location: profile.location,
  email: profile.email,
  phone: profile.phone,
  resumePath: profile.resumePath,

  availability: profile.availability,

  hero: {
    kicker: "Developer universe",
    name: profile.fullName,
    titles: profile.titles,
    headline: {
      lead: "Building Digital Experiences",
      accent: "& Scalable Systems.",
    },
    supporting: profile.shortIntro,
    primaryCta: { label: "View my projects", href: "#projects" },
    secondaryCta: { label: "Contact me", href: "/contact" },
  },

  about: {
    eyebrow: "About",
    statement: {
      before: "A student developer with",
      accent: "product taste",
      after: "and a builder's mindset.",
    },
    biography: [
      "I'm Rana Muhammad Bilal Irfan, a junior full-stack developer in Karachi and a first-year FSc Pre-Engineering student. I build responsive web applications across the stack: typed React and Next.js interfaces, Node and Express APIs, and MongoDB or PostgreSQL behind them.",
      "I completed full-stack training at Saylani Mass IT in 2025 (certificate pending) and learn mostly by shipping — FinScope, a print-ready tax tool, ConnectNova and this portfolio. I'm looking for an internship or junior role where I can keep growing inside a real codebase.",
    ],
    philosophy:
      "Build the smallest honest version first, keep it typed and readable, then add depth with intent. If a detail does not help someone understand or act, it does not ship.",
    facts: [
      { label: "Based in", value: resume.identity.location },
      { label: "Studying", value: resume.education[0]?.qualification ?? "FSc Pre-Engineering" },
      {
        label: "Trained at",
        value: `${resume.training[0]?.provider ?? "Saylani Mass IT"} — ${resume.training[0]?.programme ?? "Full Stack Development"}`,
      },
      {
        label: "Languages",
        value: resume.languages
          .map((language) => `${language.name} (${language.level})`)
          .join(" · "),
      },
    ],
    pillars: [
      {
        index: "01",
        title: "Full-Stack Development",
        description:
          "React, Next.js and TypeScript on the surface; Node.js, Express and MongoDB or PostgreSQL underneath.",
        icon: "layers",
      },
      {
        index: "02",
        title: "Responsive Interfaces",
        description:
          "Layouts composed for phones first and checked at every breakpoint, with accessible states and keyboard paths.",
        icon: "puzzle",
      },
      {
        index: "03",
        title: "3D & Creative Development",
        description:
          "Three.js and React Three Fiber for interfaces with genuine depth, built inside a performance budget.",
        icon: "compass",
      },
      {
        index: "04",
        title: "Currently Learning",
        description:
          "AI integration, application architecture and real-time rendering — applied to personal projects, not claimed as experience.",
        icon: "sparkles",
      },
    ] satisfies Pillar[],
    stats: [] as Stat[],
    interests: [
      "Full-Stack Development",
      "Responsive Web Design",
      "3D Web Development",
      "Artificial Intelligence",
      "Financial Technology",
      "Design Systems",
    ],
    currently: {
      label: "Currently",
      title: "Studying FSc and building ConnectNova",
      description:
        "First year of FSc Pre-Engineering, building ConnectNova and refining this portfolio — and looking for an internship or junior developer role.",
    },
    next: {
      label: "Next",
      title: "A junior full-stack role",
      description:
        "My goal is to work as a junior full-stack developer in a real product team, with backend, database and interactive 3D work as the areas I keep pushing.",
    },
  },

  contact: {
    eyebrow: "Contact",
    headline: "Have an idea? Let's build something worth shipping.",
    supporting:
      "Open to internships, junior roles and freelance work on responsive, full-stack web applications. Tell me what you're building.",
    note:
      "Your details are only used to reply. Messages are validated in the browser and again on the server; if email delivery is not configured, the form says so instead of pretending it sent.",
  },

  seo: {
    title:
      "Rana Muhammad Bilal Irfan — Junior Full Stack Developer & Web Developer",
    description:
      "Rana Muhammad Bilal Irfan is a junior full-stack developer and FSc Pre-Engineering student in Karachi, building responsive web applications with React, Next.js, TypeScript, Node.js, Express and Three.js.",
    url: profile.siteUrl,
  },
} as const;

export type Personal = typeof personal;
