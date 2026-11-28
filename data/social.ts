import { channelLabels, profile, type ProfileLinkId } from "@/data/profile";

/**
 * Social links are derived from `data/profile.ts`.
 *
 * `socials` contains only channels with a real URL, so no icon ever points at
 * a platform home page or an invented profile. `pendingChannels` lists the
 * channels that are intentionally unpublished, so the UI can say so plainly.
 */

export type SocialIcon =
  | "github"
  | "linkedin"
  | "instagram"
  | "facebook"
  | "x"
  | "mail";

export type Social = {
  label: string;
  handle: string;
  href: string;
  icon: SocialIcon;
};

export type PendingChannel = {
  label: string;
  icon: SocialIcon;
};

const iconFor: Record<ProfileLinkId, SocialIcon> = {
  github: "github",
  linkedin: "linkedin",
  instagram: "instagram",
  facebook: "facebook",
  x: "x",
};

const channelOrder: ProfileLinkId[] = [
  "github",
  "linkedin",
  "x",
  "instagram",
  "facebook",
];

export const socials: Social[] = channelOrder.flatMap((id) => {
  const channel = profile.links[id];
  if (!channel.url) return [];
  return [
    {
      label: channelLabels[id],
      handle: channel.username ? `@${channel.username}` : channelLabels[id],
      href: channel.url,
      icon: iconFor[id],
    },
  ];
});

if (profile.email) {
  socials.splice(1, 0, {
    label: "Email",
    handle: profile.email,
    href: `mailto:${profile.email}`,
    icon: "mail",
  });
}

export const pendingChannels: PendingChannel[] = [
  ...(profile.email ? [] : [{ label: "Email", icon: "mail" as const }]),
  ...channelOrder
    .filter((id) => !profile.links[id].url)
    .map((id) => ({ label: channelLabels[id], icon: iconFor[id] })),
];

/** True while at least one channel is still unpublished. */
export const hasPendingChannels = pendingChannels.length > 0;

/**
 * Primary navigation. Each item is a real App Router page, so the navbar and
 * footer always point at a route that exists instead of an in-page anchor.
 */
export const navLinks = [
  { label: "Home", href: "/", id: "home" },
  { label: "About", href: "/about", id: "about" },
  { label: "Skills", href: "/skills", id: "skills" },
  { label: "Projects", href: "/projects", id: "projects" },
  { label: "Experience", href: "/experience", id: "experience" },
  { label: "Services", href: "/services", id: "services" },
  { label: "Achievements", href: "/achievements", id: "achievements" },
  { label: "FAQ", href: "/faq", id: "faq" },
  { label: "Blog", href: "/blog", id: "blog" },
  { label: "Contact", href: "/contact", id: "contact" },
] as const;

/** Secondary links: pages that exist but would crowd the primary navbar. */
export const utilityLinks = [
  { label: "Resume", href: "/resume" },
  { label: "Experiences", href: "/experiences" },
  { label: "Terminal", href: "/about#terminal" },
] as const;
