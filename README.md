# Rana Bilal Irfan — 3D Developer Portfolio

A dark, interactive portfolio for **Rana Bilal Irfan** — Full-Stack Developer,
Creative Developer and AI Enthusiast — built with Next.js 15 (App Router),
React 19, TypeScript, Tailwind CSS v4, Framer Motion, GSAP and Three.js /
React Three Fiber.

Every 3D scene, transition and section from the original design is preserved.
There is no database or auth. The contact form validates in the browser and
again on the server (`app/api/contact/route.ts`) and delivers through a
transactional email API. Delivery needs `RESEND_API_KEY` and a recipient; without
them the route answers `not_configured` and the UI says plainly that the message
was not sent.

## Commands

```bash
bun install        # install dependencies (or: npm install)
bun run dev        # development server → http://127.0.0.1:3000
bun run typecheck  # TypeScript, no emit
bun run build      # production build
bun run start      # serve the production build
```

> On Windows, if port 3000 is reserved by the OS, run
> `bun node_modules/next/dist/bin/next dev --hostname 127.0.0.1 --port 3100`.

## Identity and content

Identity, professional titles and every social link live in **one file**:

| File | Contents |
| --- | --- |
| `data/profile.ts` | Full name, initials, titles, headline, intro, email, location, résumé path, canonical URL, GitHub / LinkedIn / Instagram / Facebook / X |
| `data/personal.ts` | Hero, About, Contact and SEO copy — reads identity from `profile.ts` |
| `data/social.ts` | Socials derived from `profile.ts` (verified only) + navigation |
| `data/projects.ts` | Four project case studies: FinScope, ConnectNova, Tax Cover Slip Generator, this portfolio |
| `data/skills.ts` | 29 technologies in six categories, each with an icon and accent |
| `data/experience.ts` | Learning-journey timeline |
| `data/services.ts` | Service cards |
| `data/achievements.ts` | Counters and accomplishments |

### Publish the remaining channels

Every channel in `profile.ts` is confirmed: GitHub, LinkedIn, X, Instagram,
Facebook and email. A channel whose `url` is set to `null` is never rendered as
a link — the Connect section lists it as `Pending` instead, so no icon ever
points at a guessed handle.

Set the production origin for canonical URLs, `sitemap.xml`, `robots.txt` and
Open Graph with `NEXT_PUBLIC_SITE_URL` (falls back to `https://ranabilalirfan.dev`).

### Screenshots

`public/projects/*.jpg` currently contain **generated preview artwork**, not
screenshots of the running apps. To use real captures, drop the files in
`public/projects/` and list them in the project's `images` array — the card,
case-study modal and gallery all read from there. A project with no images (the
Tax Cover Slip Generator) renders a code-built A4 layout preview instead of an
unrelated stock photo.

### Résumé

`resumePath` points at `public/resume/Rana_Muhammad_Bilal_Irfan_Resume.pdf`, so
the download button works everywhere. Regenerate it with `bun run resume:pdf`
after changing `data/resume.ts`.

## Contact delivery

Copy `.env.example` to `.env.local` and fill in:

```bash
RESEND_API_KEY=            # https://resend.com/api-keys
CONTACT_TO_EMAIL=          # recipient inbox (required if no profile.email)
CONTACT_FROM_EMAIL=Portfolio <onboarding@resend.dev>
```

Keep the Resend test sender until your domain is verified. The endpoint
re-validates with Zod, rate-limits by IP (five messages per ten minutes) and
never logs message contents.

## Architecture

```
app/                 layout, page, loading, not-found, robots, sitemap,
                     opengraph-image, api/contact
components/
  layout/            Navbar, Footer, Preloader
  sections/          Hero, About, Skills, Projects, Experience, Services,
                     CreativeShowcase, GitHubLive, Achievements, Connect, Contact
  canvas/            HeroScene, TechStackSpheres, ParticleBackground,
                     FloatingGeometry, ContactGlobe
  ui/                SectionHeading, ProjectModal, ProjectFallbackPreview,
                     SkillCard, ProfileCard, Counter, SocialLinks, BrandIcons,
                     Marquee, SceneFallback, DeferredScene, LazyAssistant
  animations/        ScrollReveal, MagneticButton, TextReveal
  providers/         SmoothScrollProvider (Lenis), MotionProvider
data/                editable content files
hooks/               useMediaQuery, useReducedMotion, useNearViewport
lib/                 utils, constants, zod validations
```

Notes:

- Every Three.js scene is a Client Component, imported with `next/dynamic` and
  `ssr: false`, with a Suspense/loading fallback and `dpr={[1, 2]}`.
- `HeroScene`, `TechStackSpheres`, `ContactGlobe` and `FloatingGeometry` reduce
  geometry detail, particle counts and textures on small screens.
- Motion honours `prefers-reduced-motion`; Lenis is disabled on touch devices,
  GSAP timelines are skipped and Framer Motion uses
  `MotionConfig reducedMotion="user"`. Scroll libraries load only when their
  section approaches the viewport.
- The preloader runs once per browser tab (session storage) and is skipped for
  reduced-motion visitors.
- The achievements particle field mounts only when its section approaches the
  viewport, so it does not cost a WebGL context on first paint.
- `/opengraph-image` renders the social card at request time with `next/og`.

## Deployment

The project is a standard Next.js app. It builds to `.next` with
`bun run build` and can be deployed to any Next.js-compatible host. If you deploy
through Freebuff Sites, run the Next.js preparation tool first so the app is
packaged for the Workers runtime.
