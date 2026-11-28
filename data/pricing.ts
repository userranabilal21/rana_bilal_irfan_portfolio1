/**
 * Estimated starting prices, in Pakistani Rupees.
 *
 * DRAFT RATES — review and confirm before publishing. Ranges are conservative
 * Pakistani freelance-market estimates for a small project, not fixed quotes.
 * Edit the numbers here and both the Services section and the assistant update.
 */

export type PricingItem = {
  id: string;
  title: string;
  /** Typical starting range in PKR for a small project. */
  min: number;
  max: number;
  /** What the range usually covers. */
  scope: string;
};

export const pricingNote =
  "Estimated starting ranges in PKR for a typical small project. The final quote depends on pages, features, design and integrations.";

export const pricing: PricingItem[] = [
  {
    id: "landing",
    title: "Landing page",
    min: 15000,
    max: 35000,
    scope: "One focused page, responsive, contact or sign-up action.",
  },
  {
    id: "portfolio",
    title: "Portfolio website",
    min: 20000,
    max: 45000,
    scope: "Personal site with projects, about, skills and contact.",
  },
  {
    id: "business",
    title: "Business website",
    min: 40000,
    max: 90000,
    scope: "Up to 8 pages, services, contact form and basic SEO.",
  },
  {
    id: "ecommerce",
    title: "E-commerce website",
    min: 80000,
    max: 200000,
    scope: "Product catalogue, cart and checkout front end.",
  },
  {
    id: "redesign",
    title: "Redesign & improvements",
    min: 20000,
    max: 60000,
    scope: "Visual refresh, responsive fixes and speed work.",
  },
  {
    id: "frontend",
    title: "Frontend development",
    min: 30000,
    max: 80000,
    scope: "React or Next.js build from an existing design.",
  },
  {
    id: "interactive",
    title: "Custom interactive website",
    min: 60000,
    max: 180000,
    scope: "3D, motion and custom interactions with a 2D fallback.",
  },
];

export function formatPkr(value: number): string {
  return `PKR ${value.toLocaleString("en-PK")}`;
}
