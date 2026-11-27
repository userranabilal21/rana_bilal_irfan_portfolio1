/**
 * Blog content.
 *
 * Only real, technical notes about this actual codebase are published here —
 * no invented case studies, client stories or personal claims. Add a new entry
 * and it appears in the listing, its category filters and its own route.
 *
 * `body` supports a very small subset of Markdown: paragraphs, "## " headings,
 * "- " list items and ``` fenced code blocks (optionally with a language).
 */

export type BlogCategory =
  | "JavaScript"
  | "React"
  | "Next.js"
  | "TypeScript"
  | "AI"
  | "Three.js"
  | "Web Development";

export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; language: string; code: string };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date. */
  date: string;
  categories: BlogCategory[];
  tags: string[];
  isDraft?: boolean;
  /** Parsed blocks. */
  blocks: BlogBlock[];
};

export const blogCategories: BlogCategory[] = [
  "JavaScript",
  "React",
  "Next.js",
  "TypeScript",
  "AI",
  "Three.js",
  "Web Development",
];

/** Splits a fenced Markdown-ish body into renderable blocks. */
function parse(body: string): BlogBlock[] {
  const blocks: BlogBlock[] = [];
  const lines = body.trim().split("\n");
  let paragraph: string[] = [];
  let list: string[] = [];
  let code: string[] | null = null;
  let codeLanguage = "";

  const flushParagraph = () => {
    if (paragraph.length > 0) {
      // Inline code spans are rendered as plain text here; strip the marks so
      // the paragraph reads cleanly instead of showing stray backticks.
      blocks.push({
        type: "paragraph",
        text: paragraph.join(" ").replace(/`/g, ""),
      });
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list.length > 0) {
      blocks.push({ type: "list", items: list });
      list = [];
    }
  };

  for (const line of lines) {
    if (line.trimStart().startsWith("```")) {
      if (code) {
        blocks.push({
          type: "code",
          language: codeLanguage || "text",
          code: code.join("\n"),
        });
        code = null;
        codeLanguage = "";
      } else {
        flushParagraph();
        flushList();
        code = [];
        codeLanguage = line.trim().slice(3).trim();
      }
      continue;
    }

    if (code) {
      code.push(line);
      continue;
    }

    if (line.trim() === "") {
      flushParagraph();
      flushList();
      continue;
    }

    if (line.startsWith("## ")) {
      flushParagraph();
      flushList();
      blocks.push({ type: "heading", text: line.slice(3).trim() });
      continue;
    }

    if (line.startsWith("- ")) {
      flushParagraph();
      list.push(line.slice(2).trim());
      continue;
    }

    flushList();
    paragraph.push(line.trim());
  }

  flushParagraph();
  flushList();
  if (code) {
    blocks.push({ type: "code", language: codeLanguage || "text", code: code.join("\n") });
  }

  return blocks;
}

const posts: BlogPost[] = [
  {
    slug: "pinned-project-showcase",
    title: "How the pinned project showcase actually works",
    excerpt:
      "One GSAP ScrollTrigger timeline, five full-screen slides, and a matchMedia fallback so touch devices never get trapped in a pin.",
    date: "2026-11-20",
    categories: ["Next.js", "Web Development"],
    tags: ["GSAP", "ScrollTrigger", "Next.js"],
    blocks: parse(`
This note walks through the scroll-driven project showcase that runs on this portfolio. It is a description of the code in this repository, not a general tutorial.

## The shape of the sequence

The desktop sequence pins the stage for the length of the project list and scrubs a timeline as the visitor scrolls. Each slide enters from below, the outgoing slide lifts and recedes, and the text items stagger in behind the image reveal.

- The trigger starts at \`top top\` and ends after \`(count - 1) x 1.08\` viewport heights
- \`scrub: 0.9\` smooths the timeline against the scroll position
- \`invalidateOnRefresh\` keeps the end distance correct after a resize

\`\`\`ts
const timeline = gsap.timeline({
  defaults: { ease: "none" },
  scrollTrigger: {
    trigger: root,
    start: "top top",
    end: () => "+=" + window.innerHeight * (count - 1) * 1.08,
    pin: stage,
    scrub: 0.9,
    invalidateOnRefresh: true,
  },
});
\`\`\`

## Why matchMedia matters

Pinning on a phone is a scroll trap. The whole sequence is wrapped in \`gsap.matchMedia()\` with a \`min-width: 1024px\` and \`prefers-reduced-motion: no-preference\` query, so small screens and reduced-motion visitors get the same markup as a plain vertical stack.

When the media query stops matching, the cleanup returned from the context reverts every inline style the timeline set, which is what keeps the stacked layout intact after a rotation or a resize.

## The margins

The stage is a floating panel, not an edge-to-edge film. It uses a viewport-height offset for its own height and a padded wrapper, with the pin starting 24 pixels below the top of the viewport, so the panel never touches the edges while it is presented.

## Cleanup

ScrollTrigger instances live inside the matchMedia context, the Load and font-ready refreshes are removed on unmount, and the custom smooth-scroll event listener is detached. Without that, a route change would leave a stale trigger measuring the old page.
`),
  },
  {
    slug: "magnetic-footer-type",
    title: "Magnetic footer typography with GSAP quickTo",
    excerpt:
      "Eighteen letters, one pointer handler, zero React renders: cursor-distance magnification that never flickers.",
    date: "2026-11-24",
    categories: ["React", "TypeScript", "Web Development"],
    tags: ["GSAP", "React", "TypeScript"],
    blocks: parse(`
The oversized FULL STACK DEVELOPER wordmark at the bottom of every page responds to the cursor letter by letter. This note explains the technique used here.

## Measure once, in page coordinates

Each letter's centre is stored once in page coordinates, so the pointer handler never needs \`getBoundingClientRect()\` during a move. A \`ResizeObserver\`, a resize listener and \`document.fonts.ready\` re-measure when the type reflows.

\`\`\`ts
letters.forEach((letter, index) => {
  centers[index] = {
    x: originX + letter.offsetLeft + letter.offsetWidth / 2,
    y: originY + letter.offsetTop + letter.offsetHeight / 2,
  };
});
\`\`\`

## Per-letter setters instead of state

Every letter gets three \`quickTo\` setters — scale, x and y. The pointer loop writes straight to the DOM through GSAP, so moving the mouse never triggers a React render.

\`\`\`ts
const setScale = letters.map((letter) =>
  gsap.quickTo(letter, "scale", { duration: 0.55, ease: "power3.out" }),
);

const influence = Math.max(0, 1 - distance / radius) ** 2;
setScale[index](1 + influence * 0.52);
\`\`\`

## The falloffs

Distance is weighted on the vertical axis so the influence spreads along the line rather than blooming as a circle. Squaring the linear falloff gives one dominant letter, a gentle ring of neighbours, and untouched letters further away.

## Touching the class instead of the colour

Colour and glow only change on the dominant letter, driven by a CSS class. Interpolating colour for eighteen letters on every frame would cost far more than the transform itself.

## Touch and reduced motion

Coarse pointers get a slow automatic sweep driven by \`gsap.ticker\`, so the type still breathes without a hover. Reduced-motion visitors get static type and no ticker at all.
`),
  },
  {
    slug: "webgl-performance-budget-threejs",
    title: "Keeping five Three.js scenes inside a frame budget",
    excerpt:
      "Sample technical note: capping DPR, lazy-loading WebGL canvases with dynamic imports, and providing static fallbacks for reduced motion.",
    date: "2026-11-18",
    categories: ["Three.js", "JavaScript", "Web Development"],
    tags: ["Three.js", "R3F", "Performance"],
    isDraft: true,
    blocks: parse(`
This sample technical note documents the WebGL performance patterns used across this portfolio's 3D scenes.

## Dynamic imports and Suspense

Every 3D canvas — the hero sculpture, technology constellation, geometry playground and contact globe — is loaded with \`next/dynamic\` and \`ssr: false\`, so Three.js never blocks the initial HTML render.

\`\`\`ts
const HeroScene = dynamic(() => import("@/components/canvas/HeroScene"), {
  ssr: false,
  loading: () => <SceneFallback label="Loading sculpture" />,
});
\`\`\`

## Capping device pixel ratio

High-DPI screens can multiply fragment shader cost by 4x or more. Capping \`dpr\` keeps GPU load predictable across laptops and mobile devices.

- Desktop canvases cap at \`1.8\`
- Mobile canvases cap at \`1.4\`
- Reduced-motion users skip continuous frame loops
`),
  },
  {
    slug: "ai-market-intelligence-notes",
    title: "Designing practical AI summaries for financial dashboards",
    excerpt:
      "Sample draft: structuring typed financial context before passing it to a model, so AI output stays grounded in real portfolio data.",
    date: "2026-11-15",
    categories: ["AI", "TypeScript", "JavaScript"],
    tags: ["AI", "FinScope", "TypeScript"],
    isDraft: true,
    blocks: parse(`
This sample draft outlines the design principles behind AI-assisted market intelligence in FinScope: treating AI as a structured summarisation layer rather than a detached chat box.

## Normalise data before prompting

Financial APIs return inconsistent shapes and update cadences. Normalising quotes, positions and news into one typed schema first ensures that any summary references the exact numbers shown on screen.

\`\`\`ts
type PositionContext = {
  symbol: string;
  unrealizedPnl: number;
  allocationPct: number;
  recentHeadlines: string[];
};
\`\`\`

## Grounding output in UI state

- Keep summaries concise and scannable alongside the chart
- Separate factual metrics from generated commentary
- Fail gracefully when an upstream market or AI endpoint is unavailable
`),
  },
];

export const postsByDate: BlogPost[] = [...posts].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
);

export type BlogCover = {
  src: string;
  alt: string;
};

/**
 * Editorial cover images, one per article. Downloaded from Unsplash under the
 * Unsplash License (free to use, no attribution required), cropped to 16:9 and
 * re-encoded as WebP so the repo ships an optimised source rather than a 5 MB
 * original. These are illustrations for the writing — never project screenshots.
 */
export const blogCovers: Record<string, BlogCover> = {
  "pinned-project-showcase": {
    src: "/images/blog/blog-code.webp",
    alt: "Laptop and monitor showing a dark code editor beside a browser preview",
  },
  "magnetic-footer-type": {
    src: "/images/blog/blog-editor.webp",
    alt: "Close view of a code editor with a dark theme open on screen",
  },
  "webgl-performance-budget-threejs": {
    src: "/images/blog/blog-monitor.webp",
    alt: "Developer desk with monitors displaying code in a dim room",
  },
  "ai-market-intelligence-notes": {
    src: "/images/blog/blog-workspace.webp",
    alt: "Bright desk with an open laptop showing code, headphones and a plant",
  },
};

export function getBlogCover(slug: string): BlogCover | undefined {
  return blogCovers[slug];
}

export function readingTime(post: BlogPost): number {
  const text = post.blocks
    .map((block) => {
      if (block.type === "paragraph" || block.type === "heading") return block.text;
      if (block.type === "list") return block.items.join(" ");
      return block.code;
    })
    .join(" ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatPostDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}