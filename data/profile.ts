/**
 * Identity, professional titles and social links.
 *
 * Personal facts live in `data/resume.ts`; this file adapts them for the site's
 * UI (hero, about, contact, footer, social icons, GitHub panel, SEO). Update
 * contact details in one place.
 *
 * Rules for this file:
 * - A channel only gets a URL once it has been confirmed. Anything unknown stays
 *   `null` and the UI renders nothing.
 * - `phone` is published only because it was explicitly supplied for the resume
 *   and contact section. Set it to `null` to hide it everywhere.
 */

import { resume } from "@/data/resume";

export type ProfileLinkId =
  | "github"
  | "linkedin"
  | "instagram"
  | "facebook"
  | "x";

export type ProfileChannel = {
  /** Display handle without the leading @, or null when not provided. */
  username: string | null;
  /** Full profile URL, or null when not provided. */
  url: string | null;
};

export type Profile = {
  fullName: string;
  initials: string;
  professionalTitle: string;
  titles: readonly string[];
  headline: string;
  shortIntro: string;
  email: string | null;
  phone: string | null;
  location: string | null;
  /** Path inside /public to the generated, verified PDF. */
  resumePath: string | null;
  /** Canonical origin used for metadata, sitemap and robots. */
  siteUrl: string;
  availability: {
    available: boolean;
    label: string;
  };
  links: Record<ProfileLinkId, ProfileChannel>;
};

export const profile: Profile = {
  // Display name used across the site; the legal full name stays in the resume.
  fullName: resume.identity.shortName,
  initials: "RB",
  professionalTitle: resume.identity.title,
  titles: ["Junior Full Stack Developer", "Web Developer"],
  headline: "Building digital experiences that work everywhere.",
  shortIntro:
    "I'm a junior full-stack developer and FSc Pre-Engineering student in Karachi, building modern, responsive web applications — from typed React interfaces to the APIs and databases behind them.",

  email: resume.identity.email,
  phone: resume.identity.phone,
  location: resume.identity.location,
  resumePath: resume.resumePath,
  siteUrl: resume.identity.siteUrl,

  availability: {
    available: true,
    label: "Open to internships & junior roles",
  },

  links: {
    github: {
      username: resume.identity.githubHandle,
      url: resume.identity.github,
    },
    linkedin: {
      username: resume.identity.linkedinHandle,
      url: resume.identity.linkedin,
    },
    instagram: {
      username: "ranabilal_irfan",
      url: "https://www.instagram.com/ranabilal_irfan/",
    },
    facebook: {
      username: "ranabilal_irfan",
      url: "https://www.facebook.com/ranabilal_irfan",
    },
    x: {
      username: resume.identity.xHandle,
      url: resume.identity.x,
    },
  },
};

export const channelLabels: Record<ProfileLinkId, string> = {
  github: "GitHub",
  linkedin: "LinkedIn",
  instagram: "Instagram",
  facebook: "Facebook",
  x: "X (Twitter)",
};
