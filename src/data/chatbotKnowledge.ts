
export type ChatTopic = {
  id: string;
  title: string;
  icon: string;
  answer: string;
  suggestions: string[];
  keywords: string[];
};

export const chatbotTopics: ChatTopic[] = [
  {
    id: "about",
    title: "About Rana",
    icon: "user",
    answer:
      "I'm Rana Muhammad Bilal Irfan, a Junior Full Stack Developer from Karachi, Pakistan. I'm currently studying FSc Pre-Engineering and building modern web applications. I also completed Full Stack Development training at Saylani Mass IT.",
    suggestions: ["What are you studying?", "Where are you based?"],
    keywords: ["about", "who are you", "introduce", "introduction", "rana", "yourself", "name", "location", "karachi", "education"],
  },
  {
    id: "pricing",
    title: "Website Pricing",
    icon: "wallet",
    answer:
      "Website pricing depends on the design, number of pages, features and technical requirements. A portfolio, landing page, business website and e-commerce store all have different development needs. Tell me what kind of website you need to discuss an estimate.",
    suggestions: ["How much for a portfolio?", "What affects website cost?"],
    keywords: ["price", "pricing", "cost", "charges", "budget", "rate", "estimate", "how much", "payment"],
  },
  {
    id: "types",
    title: "Website Types",
    icon: "globe",
    answer:
      "I can help explain different website categories:\n\n• Portfolio — showcases a person's skills and work.\n• Business — presents a company's services and information.\n• Landing Page — focuses on one product, service or campaign.\n• E-commerce — sells products online.\n• Blog — publishes articles and content.\n• Educational — shares courses and learning resources.\n• Web Application — provides interactive online tools and services.",
    suggestions: ["What is an e-commerce website?", "What is a landing page?"],
    keywords: ["types", "type", "kind", "categories", "portfolio website", "business website", "landing page", "ecommerce", "e-commerce", "blog", "educational", "web application"],
  },
  {
    id: "skills",
    title: "My Skills",
    icon: "code",
    answer:
      "My current technology stack includes:\n\n• Frontend: HTML, CSS, JavaScript, TypeScript, React, Next.js and Tailwind CSS.\n• Backend: Node.js and Express.js.\n• Databases: MongoDB and PostgreSQL.\n• Other tools: Java, Figma and Three.js.\n\nI continue improving my development skills through practical projects.",
    suggestions: ["Do you know React?", "Which backend technologies do you use?"],
    keywords: ["skills", "technology", "technologies", "stack", "programming", "languages", "frontend", "backend", "react", "javascript", "typescript", "nextjs", "next.js"],
  },
  {
    id: "projects",
    title: "My Projects",
    icon: "layers",
    answer:
      "Some of my projects include:\n\n• FinScope — a personal finance and market information dashboard.\n• ConnectNova — a web platform project currently in development.\n• Tax Cover Slip Generator — a utility for generating tax cover slips.\n• 3D Developer Portfolio — my interactive developer portfolio.\n\nYou can explore the available project details in the Projects section of my portfolio.",
    suggestions: ["Tell me about FinScope", "Which projects are completed?"],
    keywords: ["projects", "work", "portfolio work", "finscope", "connectnova", "tax cover", "cover slip", "developer portfolio"],
  },
  {
    id: "process",
    title: "Development Process",
    icon: "workflow",
    answer:
      "My website development process follows these steps:\n\n1. Understand the requirements.\n2. Plan the structure and features.\n3. Design the user interface.\n4. Develop the frontend.\n5. Add backend functionality when needed.\n6. Test responsiveness and functionality.\n7. Optimize and prepare for deployment.",
    suggestions: ["Do you create responsive websites?", "Do you develop backend systems?"],
    keywords: ["process", "workflow", "how do you work", "steps", "development", "responsive", "mobile", "build website", "create website"],
  },
  {
    id: "contact",
    title: "Contact & Hiring",
    icon: "mail",
    answer:
      "You can connect with me through the social links available in my portfolio. Visit the Contact section to find my available contact details and professional profiles. For a project inquiry, include your website type, required features and expected timeline.",
    suggestions: ["How can I hire you?", "Where can I find your GitHub?"],
    keywords: ["contact", "hire", "hiring", "email", "reach", "linkedin", "github", "social", "talk", "connect"],
  },
];

export function findChatAnswer(question: string): ChatTopic | undefined {
  const normalized = question
    .toLowerCase()
    .replace(/[^\w\s.-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!normalized) return undefined;

  const words = normalized.split(" ");

  let bestMatch: ChatTopic | undefined;
  let bestScore = 0;

  for (const topic of chatbotTopics) {
    let score = 0;

    for (const keyword of topic.keywords) {
      const key = keyword.toLowerCase();

      // Longer, more specific keywords outrank generic ones: "finscope" must
      // beat the word "about" in "Tell me about FinScope".
      const weight = key.includes(" ") ? 3.5 : key.length >= 7 ? 2.5 : 2;

      if (normalized.includes(key)) {
        score += weight;
      } else if (key.length > 3 && words.includes(key)) {
        score += weight / 2;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestMatch = topic;
    }
  }

  return bestScore >= 2 ? bestMatch : undefined;
}

export const fallbackAnswer =
  "I'm ASK RANA, a portfolio assistant. I can answer questions about Rana, website pricing, website types, skills, projects, development process and contact information. Please choose one of the topics above.";
