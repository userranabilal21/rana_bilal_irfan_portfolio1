import { personal } from "@/data/personal";
import { pricing, formatPkr } from "@/data/pricing";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { resume } from "@/data/resume";
import { skills } from "@/data/skills";

/**
 * Ask Rana answers from this file only. There is no model, API key or network
 * call: the matcher runs in the browser against the same data as the site.
 * Answers are written in the third person and never invent a fact.
 */

export type ChatTopic = {
  id: string;
  title: string;
  answer: string;
  keywords: string[];
};

const skillGroups = [
  { label: "Frontend", category: "frontend" },
  { label: "Backend", category: "backend" },
  { label: "Databases", category: "database" },
  { label: "3D & creative", category: "creative" },
  { label: "Tools", category: "tools" },
  { label: "Interests", category: "interests" },
]
  .map((group) => ({
    label: group.label,
    names: skills
      .filter((skill) => skill.category === group.category)
      .map((skill) => skill.name),
  }))
  .filter((group) => group.names.length > 0);

const skillLines = skillGroups
  .map((group) => `• ${group.label}: ${group.names.join(", ")}`)
  .join("\n");

const projectLines = projects
  .map((project) => {
    const link = project.liveUrl ? `\n   ${project.liveUrl}` : "";
    return `• ${project.name} — ${project.category}. ${project.description}${link}`;
  })
  .join("\n");

const pricingLines = pricing
  .map((item) => `• ${item.title}: ${formatPkr(item.min)} – ${formatPkr(item.max)}`)
  .join("\n");

const education = resume.education[0];
const matric = resume.education.find((entry) => entry.id === "matric");
const training = resume.training[0];

const contactLines = [
  profile.email ? `Email: ${profile.email}` : null,
  profile.phone ? `Phone: ${profile.phone}` : null,
  profile.links.github.url ? `GitHub: ${profile.links.github.url}` : null,
  profile.links.linkedin.url ? `LinkedIn: ${profile.links.linkedin.url}` : null,
  "Contact page: /contact",
]
  .filter(Boolean)
  .join("\n");

export const chatbotTopics: ChatTopic[] = [
  {
    id: "about",
    title: "About Rana",
    answer:
      `Rana Bilal Irfan is a junior full-stack developer and web developer from ${profile.location ?? "Karachi, Pakistan"}. He builds responsive web applications with React, Next.js and TypeScript, with Node.js, Express and MongoDB or PostgreSQL behind them.\n\n` +
      "He is currently in the first year of FSc Pre-Engineering and completed full-stack development training at Saylani Mass IT in 2025. He is looking for an internship or junior developer role.",
    keywords: [
      "about", "who is", "who are you", "introduce", "introduction", "rana",
      "yourself", "name", "location", "based", "where are you", "where do you live",
      "karachi", "kaun", "kon", "tumhara naam", "aap kaun", "kya karte ho", "apna batao",
    ],
  },
  {
    id: "education",
    title: "Education",
    answer:
      (education
        ? `${education.qualification} at ${education.institution} (${education.period}). `
        : "") +
      (matric ? `Matriculation was completed with an 83% result. ` : "") +
      (training
        ? `He completed the ${training.programme} programme at ${training.provider} in ${training.period}; the certificate is still pending.`
        : ""),
    keywords: [
      "education", "study", "studying", "student", "fsc", "matric", "school",
      "college", "saylani", "training", "certificate", "padhai", "parhai",
      "kahan parhte", "kya parh rahe",
    ],
  },
  {
    id: "skills",
    title: "Skills",
    answer: `Rana works with these technologies:\n\n${skillLines}`,
    keywords: [
      "skills", "skill", "technology", "technologies", "stack", "programming",
      "languages", "frontend", "backend", "react", "javascript", "typescript",
      "nextjs", "next.js", "node", "express", "mongodb", "postgresql", "three.js",
      "seekha", "aata hai", "kya kya aata",
    ],
  },
  {
    id: "projects",
    title: "Projects",
    answer: `Twelve live projects are linked from the portfolio:\n\n${projectLines}\n\nEvery project has its own case-study page, and each link opens the published site.`,
    keywords: [
      "projects", "project", "work", "portfolio work", "live", "links",
      "kaam", "dikhao", "kya banaya", "projects dikhao",
    ],
  },
  {
    id: "pricing",
    title: "Prices",
    answer:
      `Estimated starting ranges in PKR:\n\n${pricingLines}\n\n` +
      "These are starting estimates, not fixed quotes. The final price depends on pages, features, design and integrations.",
    keywords: [
      "price", "pricing", "cost", "charges", "charge", "budget", "rate",
      "estimate", "how much", "payment", "kitna", "kitne", "paisa", "fees",
      "rate kya", "kitna charge",
    ],
  },
  {
    id: "services",
    title: "Services",
    answer:
      "Rana builds landing pages, business and portfolio websites, e-commerce front ends, redesigns, React/Next.js frontends and custom interactive sites with 3D and motion. Each project is scoped individually, with a fixed quote agreed before work starts.",
    keywords: [
      "services", "service", "types", "website types", "landing page",
      "business website", "ecommerce", "e-commerce", "redesign", "frontend",
      "interactive", "3d website", "kya banate", "website banate", "banate",
    ],
  },
  {
    id: "process",
    title: "How I work",
    answer:
      "The process is simple: understand the requirement, agree the scope and price, plan the pages and features, build the interface, connect any data or API work, test on real screen sizes, then deploy. You get the live link and the source when the project is handed over.",
    keywords: [
      "process", "workflow", "how do you work", "steps", "development",
      "responsive", "mobile", "timeline", "how long", "delivery", "kaise",
      "kitna time",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    answer: `You can reach Rana directly:\n\n${contactLines}\n\nFor a project, include the type of website, the main features and your timeline.`,
    keywords: [
      "contact", "hire", "hiring", "available", "availability", "freelance",
      "internship", "junior role", "job", "email", "reach", "linkedin", "github",
      "social", "talk", "connect", "number", "phone", "rabta", "contact kaise",
      "email kya",
    ],
  },
  {
    id: "goals",
    title: "Goals & interests",
    answer:
      `Rana's interests are ${personal.about.interests.join(", ")}. ` +
      personal.about.next.description +
      " His current focus is a junior full-stack role where he can keep learning inside a real product team.",
    keywords: [
      "goals", "goal", "future", "ambition", "ambitions", "interests",
      "interest", "ai", "artificial intelligence", "learning", "learn",
      "future plans", "mustaqbil",
    ],
  },
];

const projectAliases: Record<string, string[]> = {
  "spice-and-grill": ["spice", "grill", "spice n grill", "spice grill"],
  "quote-generator": ["quill", "quote generator", "quotegenerator"],
  "shop-luxe": ["shop luxe", "shopluxe", "luxe"],
  "saylani-assignment": ["saylani assignment", "poko", "poko beauty"],
  "saylani-form": ["saylani form", "form saylani"],
  "saylani-website": ["saylani website", "positivus", "saylani 24"],
  "mehran-attire": ["mehran", "attire"],
  anti: ["nexora", "anti", "anti1"],
  "3d-highway-racing": ["highway", "racing", "racing game", "3d racing"],
  "marvi-watches": ["marvi", "marvi watches"],
  "birthday-surprise": ["birthday", "birthday surprise"],
  "tax-guide-pakistan": ["tax guide", "taxguide", "fbr"],
};

function normalize(value: string): string {
  return value
    .toLowerCase()
    // "React.js" / "Next.js" should also match their bare names.
    .replace(/\.js\b/g, "")
    .replace(/[^\w\s.+-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Single words only match on word boundaries, so "ai" no longer fires inside
 * "explain" and "rate" no longer fires inside "generate". Multi-word keys are
 * matched as phrases.
 */
function hasWord(haystack: string, word: string): boolean {
  if (!word) return false;
  if (word.includes(" ")) return haystack.includes(word);
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|\\s)${escaped}(\\s|$)`).test(haystack);
}

/** Project names and aliases, normalised once and sorted longest first so a
 * specific alias ("spice n grill") always wins over a shorter one ("spice"). */
const projectMatchers = projects
  .flatMap((project) =>
    [project.name, ...(projectAliases[project.slug] ?? [])].map((alias) => ({
      project,
      alias: normalize(alias),
    })),
  )
  .filter((entry) => entry.alias.length > 1)
  .sort((a, b) => b.alias.length - a.alias.length);

/** Topic keywords, normalised once instead of on every question. */
const topicMatchers = chatbotTopics.map((topic) => ({
  topic,
  keywords: [...new Set(topic.keywords.map(normalize).filter(Boolean))],
}));

export type ChatAnswer = {
  topicId: string | null;
  answer: string;
};

const greetingAnswer =
  "Assalam-o-Alaikum! I can answer questions about Rana's background, skills, projects, education, starting prices or how to contact him.";

export function findChatAnswer(question: string): ChatAnswer | undefined {
  const normalized = normalize(question);
  if (!normalized) return undefined;

  // A named project is the most specific question the assistant can answer.
  const project = projectMatchers.find((entry) =>
    hasWord(normalized, entry.alias),
  )?.project;
  if (project) {
    const link = project.liveUrl ? `\n\nLive site: ${project.liveUrl}` : "";
    return {
      topicId: null,
      answer: `${project.name} — ${project.category}.\n\n${project.description}${link}`,
    };
  }

  if (/^(hi|hello|hey|salam|assalam|aoa)\b/.test(normalized)) {
    return { topicId: null, answer: greetingAnswer };
  }

  let bestTopic: ChatTopic | undefined;
  let bestScore = 0;

  for (const { topic, keywords } of topicMatchers) {
    let score = 0;
    for (const keyword of keywords) {
      // Phrases are far more specific than a single word such as "work".
      if (keyword.includes(" ")) {
        if (normalized.includes(keyword)) score += 3;
      } else if (hasWord(normalized, keyword)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }

  return bestTopic ? { topicId: bestTopic.id, answer: bestTopic.answer } : undefined;
}

export const fallbackAnswer =
  "I don't have that information in this portfolio. I can help with Rana's background, skills, projects, education, starting prices or contact details — try one of the topics below, or use the contact page.";

export const suggestedQuestions = [
  "Tell me about Spice & Grill",
  "What technologies do you use?",
  "What is your education?",
  "How much does a website cost?",
  "How can I contact you?",
];
