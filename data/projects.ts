/**
 * The twelve live projects shown across the portfolio.
 *
 * Every entry below is a real, published site. The name, category and one-line
 * description come from the page itself; the live URL is exact and opens in a
 * new tab. No repository link is invented, no feature list is claimed and no
 * technology stack is guessed — where a detail is unknown the UI shows nothing
 * rather than filling it in.
 *
 * Screenshots live in /public/projects and are real captures of each site.
 */

export type ProjectStatus = "completed" | "in-progress" | "upcoming";

export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  challenges: string[];
  tech: string[];
  /** Preview images in /public/projects, in display order. */
  images: string[];
  liveUrl: string | null;
  repoUrl: string | null;
  status: ProjectStatus;
  /** Layout weight if a project is ever shown in a grid again. */
  size: "feature" | "wide" | "tall" | "standard";
  accent: "lime" | "violet";
  /** Optional note shown when a case study is still being documented. */
  pendingDetails?: string;
};

export const statusLabel: Record<ProjectStatus, string> = {
  completed: "Live",
  "in-progress": "In development",
  upcoming: "Upcoming",
};

const NO_DETAILS =
  "A written case study has not been published for this project yet. The live site is the source of truth — open it from the button above.";

export const projects: Project[] = [
  {
    slug: "spice-and-grill",
    name: "Spice & Grill",
    category: "Restaurant Website",
    description:
      "A restaurant website for Spice N Grill, a premium dining brand, built as a responsive single-page experience.",
    overview:
      "Spice & Grill is a live restaurant website published on Netlify. It presents the Spice N Grill brand and its dining offering in a responsive layout that holds up from phone to desktop.",
    problem: "",
    solution: "",
    features: [],
    challenges: [],
    tech: [],
    images: ["/projects/spice-n-grill.jpg"],
    liveUrl: "https://spicengrillpk.netlify.app/",
    repoUrl: null,
    status: "completed",
    size: "feature",
    accent: "lime",
  },
  {
    slug: "quote-generator",
    name: "Quote Generator",
    category: "Web Tool",
    description:
      "Quill, an AI-assisted quote generator that turns a short prompt into a written quote.",
    overview:
      "Quote Generator (Quill) is a live browser tool deployed on Netlify. You describe what you need and it composes a quote you can keep.",
    problem: "",
    solution: "",
    features: [],
    challenges: [],
    tech: [],
    images: ["/projects/quote-generator.jpg"],
    liveUrl: "https://quotegeneratord.netlify.app/",
    repoUrl: null,
    status: "completed",
    size: "standard",
    accent: "violet",
  },
  {
    slug: "shop-luxe",
    name: "Shop Luxe",
    category: "E-commerce Storefront",
    description:
      "A premium e-commerce storefront built as a responsive shopping front end.",
    overview:
      "Shop Luxe is a live premium e-commerce storefront on Netlify, designed around a clean product-first layout.",
    problem: "",
    solution: "",
    features: [],
    challenges: [],
    tech: [],
    images: ["/projects/shopluxe.jpg"],
    liveUrl: "https://shopluxe1.netlify.app/",
    repoUrl: null,
    status: "completed",
    size: "tall",
    accent: "lime",
  },
  {
    slug: "saylani-assignment",
    name: "Saylani Assignment",
    category: "Storefront",
    description:
      "Poko Beauty, a skincare and natural supplements storefront built for the Saylani assignment.",
    overview:
      "Saylani Assignment is the Poko Beauty storefront: a skincare and natural supplements site published live on Netlify as part of Saylani Mass IT coursework.",
    problem: "",
    solution: "",
    features: [],
    challenges: [],
    tech: [],
    images: ["/projects/saylani-assignment-three.jpg"],
    liveUrl: "https://saylani-assignment-three.netlify.app/",
    repoUrl: null,
    status: "completed",
    size: "standard",
    accent: "violet",
  },
  {
    slug: "saylani-form",
    name: "Saylani Form",
    category: "Form Interface",
    description:
      "A responsive form interface built as part of the Saylani Mass IT front-end assignments.",
    overview:
      "Saylani Form is a live form interface on Netlify, built and deployed as part of the Saylani front-end coursework.",
    problem: "",
    solution: "",
    features: [],
    challenges: [],
    tech: [],
    images: ["/projects/saylani-form.jpg"],
    liveUrl: "https://form-sayalnicom.netlify.app/",
    repoUrl: null,
    status: "completed",
    size: "standard",
    accent: "lime",
  },
  {
    slug: "saylani-website",
    name: "Saylani Website",
    category: "Landing Page",
    description:
      "Positivus, a digital marketing agency landing page built for the Saylani website assignment.",
    overview:
      "Saylani Website is the Positivus digital marketing agency page, published live on Netlify as a Saylani coursework build.",
    problem: "",
    solution: "",
    features: [],
    challenges: [],
    tech: [],
    images: ["/projects/saylani-24.jpg"],
    liveUrl: "https://saylani-24.netlify.app/",
    repoUrl: null,
    status: "completed",
    size: "wide",
    accent: "violet",
  },
  {
    slug: "mehran-attire",
    name: "Mehran Attire",
    category: "Fashion Website",
    description:
      "A clothing brand website for Mehran Attire, built around a modern, editorial storefront.",
    overview:
      "Mehran Attire is a live clothing brand site on Netlify, presenting the label and its collection in an editorial layout.",
    problem: "",
    solution: "",
    features: [],
    challenges: [],
    tech: [],
    images: ["/projects/mehran-attire.jpg"],
    liveUrl: "https://mehranattire.netlify.app/",
    repoUrl: null,
    status: "completed",
    size: "standard",
    accent: "lime",
  },
  {
    slug: "anti",
    name: "Anti",
    category: "Web Platform",
    description:
      "NEXORA, an AI-powered developer intelligence platform presented as a live product site.",
    overview:
      "Anti is the NEXORA developer-intelligence product site, deployed live on Vercel with a dark product-focused interface.",
    problem: "",
    solution: "",
    features: [],
    challenges: [],
    tech: [],
    images: ["/projects/anti.jpg"],
    liveUrl: "https://anti1-six.vercel.app/",
    repoUrl: null,
    status: "completed",
    size: "tall",
    accent: "violet",
  },
  {
    slug: "3d-highway-racing",
    name: "3D Highway Racing",
    category: "3D Web Game",
    description:
      "A 3D highway racing game that runs in the browser, published live on Vercel.",
    overview:
      "3D Highway Racing is a playable browser racing game deployed on Vercel, built around a real-time 3D highway scene.",
    problem: "",
    solution: "",
    features: [],
    challenges: [],
    tech: [],
    images: ["/projects/3d-highway-racing.jpg"],
    liveUrl: "https://3dhighwayracing.vercel.app/",
    repoUrl: null,
    status: "completed",
    size: "feature",
    accent: "lime",
  },
  {
    slug: "marvi-watches",
    name: "Marvi Watches",
    category: "Watch Store",
    description:
      "A premium luxury watch store named Marvi Watches, published live on Vercel.",
    overview:
      "Marvi Watches is a live luxury watch storefront on Vercel, built around product presentation and a premium retail feel.",
    problem: "",
    solution: "",
    features: [],
    challenges: [],
    tech: [],
    images: ["/projects/marvi-watches.jpg"],
    liveUrl: "https://marviwatchespk.vercel.app/",
    repoUrl: null,
    status: "completed",
    size: "standard",
    accent: "violet",
  },
  {
    slug: "birthday-surprise",
    name: "Birthday Surprise",
    category: "Interactive Page",
    description:
      "An interactive birthday surprise page with a personalised greeting, live on Vercel.",
    overview:
      "Birthday Surprise is a live interactive greeting page on Vercel, built to reveal a personalised birthday message.",
    problem: "",
    solution: "",
    features: [],
    challenges: [],
    tech: [],
    images: ["/projects/birthday-surprise.jpg"],
    liveUrl: "https://birthdaysurprisepk.vercel.app/",
    repoUrl: null,
    status: "completed",
    size: "standard",
    accent: "lime",
  },
  {
    slug: "tax-guide-pakistan",
    name: "Tax Guide Pakistan",
    category: "Tax Assistant",
    description:
      "TaxGuide Pakistan, an FBR-focused smart tax assistant published live on Vercel.",
    overview:
      "Tax Guide Pakistan is a live tax guidance site on Vercel, presented as an FBR smart assistant for Pakistani taxpayers.",
    problem: "",
    solution: "",
    features: [],
    challenges: [],
    tech: [],
    images: ["/projects/tax-guide-pakistan.jpg"],
    liveUrl: "https://taxguidepakistan1.vercel.app/",
    repoUrl: null,
    status: "completed",
    size: "wide",
    accent: "violet",
  },
];

/** Shared fallback copy for the case-study page. */
export const undetailedProjectNote = NO_DETAILS;

export function getProjectHref(slug: string): string {
  return `/projects/${slug}`;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
