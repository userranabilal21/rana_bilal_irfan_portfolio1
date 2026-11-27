"use client";

import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { useEffect, useRef } from "react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { getProjectHref, statusLabel, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type ProjectSlideProps = {
  project: Project;
  index: number;
  total: number;
  /** False while a slide is stacked behind the active one on desktop. */
  interactive: boolean;
  onOpen: (project: Project) => void;
};

export function ProjectSlide({
  project,
  index,
  total,
  interactive,
  onOpen,
}: ProjectSlideProps) {
  const number = String(index + 1).padStart(2, "0");
  const count = String(total).padStart(2, "0");
  const lime = project.accent === "lime";
  const articleRef = useRef<HTMLElement>(null);

  // Mobile and tablet get a scroll-in entrance with a staggered text reveal.
  // Desktop is driven by the pinned GSAP timeline instead, and reduced-motion
  // visitors get the content immediately. The attribute is only added on the
  // client, so server HTML (and no-JS visitors) always sees every project.
  useEffect(() => {
    const article = articleRef.current;
    if (!article || typeof IntersectionObserver === "undefined") return;

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    let observer: IntersectionObserver | null = null;
    let fallback = 0;

    const disable = () => {
      observer?.disconnect();
      observer = null;
      window.clearTimeout(fallback);
      article.removeAttribute("data-slide-entrance");
      article.classList.remove("is-in-view");
    };

    const enable = () => {
      article.setAttribute("data-slide-entrance", "on");

      const reveal = () => article.classList.add("is-in-view");
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            reveal();
            observer?.disconnect();
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
      );
      observer.observe(article);

      // Safety net: content is never left hidden if the observer never fires.
      fallback = window.setTimeout(reveal, 1600);
    };

    // Desktop is driven by the pinned GSAP timeline; reduced motion shows the
    // content immediately. Only the stacked layout gets the CSS entrance.
    const sync = () => {
      disable();
      if (!reducedQuery.matches && !desktopQuery.matches) enable();
    };

    sync();
    reducedQuery.addEventListener("change", sync);
    desktopQuery.addEventListener("change", sync);
    window.addEventListener("resize", sync);

    return () => {
      disable();
      reducedQuery.removeEventListener("change", sync);
      desktopQuery.removeEventListener("change", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  return (
    <article
      ref={articleRef}
      data-project-slide
      inert={interactive ? undefined : true}
      aria-label={`${project.name} — project ${number} of ${count}`}
      className={cn(
        "relative flex w-full flex-col justify-center py-14 sm:py-16",
        "min-h-[100svh] lg:min-h-0 lg:py-0",
      )}
    >
      <div className="grid w-full items-center gap-9 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 xl:gap-20">
        {/* ---------- left: the story ---------- */}
        <div className="relative">
          <span
            aria-hidden="true"
            className="text-outline pointer-events-none absolute -top-16 -left-2 -z-10 font-display text-[clamp(5rem,8vw,7rem)] leading-none tracking-[-0.06em] opacity-45 select-none lg:-top-24 lg:text-[9.5rem]"
          >
            {number}
          </span>

          <div data-slide-item className="relative flex flex-wrap items-center gap-3">
            <span
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] tracking-[0.18em] uppercase",
                lime
                  ? "border-lime/25 bg-lime/[0.07] text-lime"
                  : "border-violet/25 bg-violet/[0.09] text-violet",
              )}
            >
              <span
                className={cn("size-1.5 rounded-full", lime ? "bg-lime" : "bg-violet")}
                aria-hidden="true"
              />
              {project.category}
            </span>

            <span className="text-[10px] tracking-[0.2em] text-ash/70 uppercase">
              {statusLabel[project.status]}
            </span>

            {project.status === "upcoming" ? (
              <span className="rounded-full border border-dashed border-white/20 px-2.5 py-1 text-[9px] tracking-[0.16em] text-bone/60 uppercase">
                Experimental
              </span>
            ) : null}
          </div>

          <h2
            data-slide-item
            className="mt-5 max-w-[18ch] text-[clamp(2.3rem,5.2vw,4.5rem)] leading-[0.92] tracking-[-0.045em]"
          >
            {project.name}
          </h2>

          <p
            data-slide-item
            className="mt-5 max-w-xl text-[14.5px] leading-relaxed text-bone/70 sm:text-[15.5px]"
          >
            {project.description}
          </p>

          {project.tech.length > 0 ? (
            <ul data-slide-item className="mt-6 flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/[0.035] px-2.5 py-1 text-[11px] text-bone/70"
                >
                  {tech}
                </li>
              ))}
            </ul>
          ) : (
            <p
              data-slide-item
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-dashed border-white/15 px-3 py-1.5 text-[11px] text-ash"
            >
              Stack to be confirmed — not guessed
            </p>
          )}

          <div data-slide-item className="mt-8 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-lime px-5 text-[13.5px] font-medium text-ink shadow-[0_18px_50px_-22px_rgba(197,255,69,0.65)] transition-colors duration-300 hover:bg-[#d4ff70]"
            >
              {project.status === "upcoming" ? "Preview the slot" : "Quick preview"}
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2}
              />
            </button>

            <Link
              href={getProjectHref(project.slug)}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-[13px] text-bone transition-colors duration-300 hover:border-lime/40 hover:bg-white/[0.04]"
            >
              Case study
              <ArrowUpRight className="size-3.5 text-ash" strokeWidth={1.8} />
            </Link>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-[13px] text-bone transition-colors duration-300 hover:border-lime/40 hover:bg-white/[0.04]"
              >
                <Play className="size-3.5" strokeWidth={1.8} />
                Live site
              </a>
            ) : null}

            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-[13px] text-bone transition-colors duration-300 hover:border-lime/40 hover:bg-white/[0.04]"
              >
                <GithubIcon className="size-4" />
                GitHub
              </a>
            ) : null}

          </div>
        </div>

        {/* ---------- right: the presentation ---------- */}
        <div data-slide-visual className="relative">
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-[-8%] rounded-full blur-2xl",
              lime
                ? "bg-[radial-gradient(circle_at_50%_45%,rgba(197,255,69,0.14),transparent_62%)]"
                : "bg-[radial-gradient(circle_at_50%_45%,rgba(167,139,250,0.16),transparent_62%)]",
            )}
          />

          <div
            data-slide-frame
            className="project-frame relative aspect-[16/11] overflow-hidden rounded-[1.6rem] border border-white/12 bg-ink-soft shadow-[0_44px_120px_-48px_rgba(0,0,0,0.95)] lg:aspect-auto lg:h-[clamp(18rem,52vh,32rem)]"
          >
            {/* Below the hero, so it loads lazily — no early preload warning. */}
            <ProjectVisual project={project} sizes="(min-width: 1024px) 56vw, 100vw" />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[1.6rem] ring-1 ring-white/10 ring-inset"
            />
            <span className="absolute right-4 bottom-4 rounded-full border border-white/12 bg-ink/70 px-2.5 py-1 font-mono text-[9.5px] tracking-[0.16em] text-bone/70 uppercase backdrop-blur-md">
              {number} / {count}
            </span>
          </div>

          <div className="pointer-events-none absolute -top-4 -left-3 hidden lg:block">
            <span className="float-chip inline-flex items-center gap-2 rounded-full border border-white/12 bg-ink/70 px-3 py-1.5 text-[10px] text-bone/75 backdrop-blur-md">
              <span
                className={cn("size-1.5 rounded-full", lime ? "bg-lime" : "bg-violet")}
                aria-hidden="true"
              />
              {project.category}
            </span>
          </div>

          <div className="pointer-events-none absolute -right-3 -bottom-4 hidden lg:block">
            <span
              className="float-chip inline-flex items-center gap-2 rounded-full border border-white/12 bg-ink/70 px-3 py-1.5 text-[10px] text-bone/75 backdrop-blur-md"
              style={{ animationDelay: "1.6s" }}
            >
              {project.tech[0] ?? "In progress"}
              {project.tech.length > 1 ? (
                <span className="text-ash/70">+{project.tech.length - 1}</span>
              ) : null}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
