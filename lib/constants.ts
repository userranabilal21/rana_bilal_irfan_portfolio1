/** Layout + motion constants shared across sections. */

export const shell =
  "mx-auto w-full max-w-[88rem] px-5 sm:px-8 lg:px-12";

export const sectionPadding = "py-24 sm:py-28 lg:py-36";

/** Cubic bezier for a confident, decelerating entrance. */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const sectionIds = [
  "top",
  "about",
  "skills",
  "projects",
  "experience",
  "services",
  "playground",
  "activity",
  "achievements",
  "connect",
  "contact",
] as const;

export const PRELOADER_KEY = "portfolio:preloaded";

export const sceneFallback = {
  label: "Preparing 3D scene",
} as const;
