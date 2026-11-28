import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CircleDashed,
  Play,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import {
  getProjectBySlug,
  getProjectHref,
  projects,
  statusLabel,
  undetailedProjectNote,
} from "@/data/projects";
import { shell } from "@/lib/constants";
import { cn } from "@/lib/utils";

type PageProps = { params: Promise<{ slug: string }> };

/** Canonical slugs plus the short aliases, so both URLs resolve directly. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return { title: "Project not found" };

  return {
    title: `${project.name} — Case Study`,
    description: project.description,
    alternates: { canonical: getProjectHref(project.slug) },
    openGraph: {
      type: "article",
      title: `${project.name} — Case Study`,
      description: project.description,
      images: project.images.length > 0 ? project.images : undefined,
    },
  };
}

function Detail({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-white/10 pt-7">
      <div className="flex items-center gap-3 text-[10px] tracking-[0.24em] text-ash uppercase">
        <span className="text-lime">{index}</span>
        <span className="h-px w-8 bg-white/20" aria-hidden="true" />
        <h2>{title}</h2>
      </div>
      <div className="mt-4 text-[14px] leading-[1.75] text-bone/75">{children}</div>
    </section>
  );
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const resolved = getProjectBySlug(slug);
  if (!resolved) notFound();

  const index = projects.findIndex((entry) => entry.slug === resolved.slug);
  if (index === -1) notFound();

  const project = projects[index];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] bg-[radial-gradient(60%_50%_at_70%_0%,rgba(197,255,69,0.06),transparent_70%)]"
      />

      <div className={cn(shell, "relative pt-28 sm:pt-32")}>
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 text-[11px] tracking-[0.18em] text-ash uppercase transition-colors hover:text-bone"
        >
          <ArrowLeft
            className="size-3.5 transition-transform group-hover:-translate-x-0.5"
            strokeWidth={1.8}
          />
          All projects
        </Link>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <span
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] tracking-[0.18em] uppercase",
              project.accent === "lime"
                ? "border-lime/25 bg-lime/[0.07] text-lime"
                : "border-violet/25 bg-violet/[0.09] text-violet",
            )}
          >
            <span
              className={cn(
                "size-1.5 rounded-full",
                project.accent === "lime" ? "bg-lime" : "bg-violet",
              )}
              aria-hidden="true"
            />
            {project.category}
          </span>
          <span className="text-[10px] tracking-[0.2em] text-ash/70 uppercase">
            {statusLabel[project.status]}
          </span>
          <span className="font-mono text-[10px] text-ash/60">
            {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        <h1 className="mt-5 max-w-4xl text-[clamp(2.4rem,6vw,4.6rem)] leading-[0.94] tracking-[-0.045em]">
          {project.name}
        </h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-bone/70">
          {project.description}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-2.5">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-lime px-5 text-[13px] font-medium text-ink transition-colors hover:bg-[#d4ff70]"
            >
              <Play className="size-3.5" strokeWidth={2} />
              Live demo
            </a>
          ) : null}
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-[13px] text-bone transition-colors hover:border-lime/40 hover:bg-white/[0.04]"
            >
              <GithubIcon className="size-4" />
              Source code
            </a>
          ) : null}
          {!project.liveUrl && !project.repoUrl ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/15 px-3.5 py-2 text-[11px] text-ash">
              <CircleDashed className="size-3.5" strokeWidth={1.7} />
              No public demo or repository link is available for this project
            </span>
          ) : null}
        </div>
      </div>

      <div className={cn(shell, "relative mt-10")}>
        <div className="relative aspect-[16/10] overflow-hidden rounded-[1.6rem] border border-white/12 bg-ink-soft shadow-[0_50px_130px_-60px_rgba(0,0,0,0.95)] sm:aspect-[16/9]">
          {project.images[0] ? (
            <Image
              src={project.images[0]}
              alt={`${project.name} — ${project.category} preview`}
              fill
              priority
              sizes="(min-width: 1024px) 88vw, 100vw"
              className="object-cover"
            />
          ) : (
            <ProjectVisual project={project} sizes="(min-width: 1024px) 88vw, 100vw" />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent"
          />
        </div>
      </div>

      <div className={cn(shell, "relative grid gap-12 py-14 lg:grid-cols-[1fr_20rem] lg:gap-16")}>
        <div className="space-y-8">
          <Detail index="01" title="Overview">
            <p>{project.overview}</p>
          </Detail>

          {project.problem ? (
            <Detail index="02" title="The problem">
              <p>{project.problem}</p>
            </Detail>
          ) : null}

          {project.solution ? (
            <Detail index="03" title="The solution">
              <p>{project.solution}</p>
            </Detail>
          ) : null}

          {project.features.length > 0 ? (
            <Detail index="04" title="Main features">
              <ul className="grid gap-2 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-[13px]">
                    <span
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-lime"
                      aria-hidden="true"
                    />
                    <span className="text-bone/70">{feature}</span>
                  </li>
                ))}
              </ul>
            </Detail>
          ) : null}

          {project.challenges.length > 0 ? (
            <Detail index="05" title="Development challenges">
              <ul className="space-y-3">
                {project.challenges.map((challenge) => (
                  <li
                    key={challenge}
                    className="flex items-start gap-3 rounded-xl border border-white/8 bg-white/[0.02] p-4 text-[13px] leading-relaxed text-bone/70"
                  >
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-violet" aria-hidden="true" />
                    {challenge}
                  </li>
                ))}
              </ul>
            </Detail>
          ) : null}

          {!project.problem && !project.solution && project.features.length === 0 ? (
            <div className="rounded-[1.4rem] border border-dashed border-white/15 p-5">
              <p className="text-[10px] tracking-[0.2em] text-ash uppercase">
                Case study
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-ash">
                {undetailedProjectNote}
              </p>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-lime px-4 text-[12.5px] font-medium text-ink transition-colors hover:bg-[#d4ff70]"
                >
                  Open the live site
                  <ArrowUpRight className="size-3.5" strokeWidth={2} />
                </a>
              ) : null}
            </div>
          ) : null}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[1.4rem] border border-white/10 bg-white/[0.02] p-5">
            <h2 className="text-[10px] tracking-[0.22em] text-ash uppercase">
              Technologies
            </h2>
            {project.tech.length > 0 ? (
              <ul className="mt-3.5 flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-bone/70"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-[12px] leading-relaxed text-ash">
                The stack is still being documented — not guessed.
              </p>
            )}
          </div>

          <dl className="space-y-3 rounded-[1.4rem] border border-white/10 bg-white/[0.02] p-5 text-[12px]">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-ash">Status</dt>
              <dd className="text-bone/80">{statusLabel[project.status]}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-ash">Category</dt>
              <dd className="text-right text-bone/80">{project.category}</dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-ash">Screenshots</dt>
              <dd className="text-bone/80">{project.images.length}</dd>
            </div>
          </dl>

          {project.pendingDetails ? (
            <div className="rounded-[1.4rem] border border-dashed border-white/15 p-5">
              <p className="text-[10px] tracking-[0.2em] text-ash uppercase">
                Still being documented
              </p>
              <p className="mt-2 text-[12px] leading-relaxed text-ash">
                {project.pendingDetails}
              </p>
            </div>
          ) : null}
        </aside>
      </div>

      <nav
        aria-label="More projects"
        className={cn(shell, "relative grid gap-3 border-t border-white/10 py-10 sm:grid-cols-2")}
      >
        <Link
          href={getProjectHref(previous.slug)}
          className="group flex items-center justify-between gap-4 rounded-[1.2rem] border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-lime/30 hover:bg-white/[0.04]"
        >
          <span>
            <span className="text-[9.5px] tracking-[0.2em] text-ash uppercase">
              Previous
            </span>
            <span className="mt-1 block text-[14px] text-bone/85">{previous.name}</span>
          </span>
          <ArrowLeft
            className="size-4 text-ash transition-transform group-hover:-translate-x-0.5 group-hover:text-lime"
            strokeWidth={1.8}
          />
        </Link>

        <Link
          href={getProjectHref(next.slug)}
          className="group flex items-center justify-between gap-4 rounded-[1.2rem] border border-white/10 bg-white/[0.02] p-5 text-right transition-colors hover:border-lime/30 hover:bg-white/[0.04]"
        >
          <span className="order-2">
            <span className="text-[9.5px] tracking-[0.2em] text-ash uppercase">
              Next
            </span>
            <span className="mt-1 block text-[14px] text-bone/85">{next.name}</span>
          </span>
          <ArrowRight
            className="size-4 text-ash transition-transform group-hover:translate-x-0.5 group-hover:text-lime"
            strokeWidth={1.8}
          />
        </Link>
      </nav>

      <div className={cn(shell, "relative pb-16")}>
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-[13px] font-medium text-ink transition-colors hover:bg-[#d4ff70]"
        >
          Discuss a project like this
          <ArrowUpRight
            className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            strokeWidth={2}
          />
        </Link>
      </div>
    </article>
  );
}
