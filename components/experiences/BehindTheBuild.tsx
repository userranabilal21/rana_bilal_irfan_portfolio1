"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleDashed,
  ExternalLink,
} from "lucide-react";
import { useState } from "react";
import { projects, statusLabel } from "@/data/projects";
import { ExpLabel, expButton, expButtonPrimary } from "@/components/experiences/primitives";
import { cn } from "@/lib/utils";

type Section = {
  id: string;
  label: string;
  value: string;
  published: boolean;
};

export function BehindTheBuild() {
  const [slug, setSlug] = useState(projects[0]?.slug ?? "");
  const [open, setOpen] = useState<string[]>(["overview"]);

  const index = projects.findIndex((project) => project.slug === slug);
  const project = projects[index] ?? projects[0];

  const go = (direction: -1 | 1) => {
    const next = (index + direction + projects.length) % projects.length;
    setSlug(projects[next].slug);
    setOpen(["overview"]);
  };

  if (!project) {
    return <p className="text-[12px] text-ash">No projects available.</p>;
  }

  const sections: Section[] = [
    {
      id: "overview",
      label: "Project overview",
      value: project.overview,
      published: project.overview.trim().length > 0,
    },
    {
      id: "problem",
      label: "The problem",
      value: project.problem,
      published: project.problem.trim().length > 0,
    },
    {
      id: "approach",
      label: "My approach",
      value: project.solution,
      published: project.solution.trim().length > 0,
    },
    {
      id: "design",
      label: "Design decisions",
      value: "",
      published: false,
    },
    {
      id: "process",
      label: "Development process",
      value: "",
      published: false,
    },
    {
      id: "tech",
      label: "Technologies used",
      value: project.tech.join(" · "),
      published: project.tech.length > 0,
    },
    {
      id: "challenges",
      label: "Challenges",
      value: project.challenges.join(" "),
      published: project.challenges.length > 0,
    },
    {
      id: "result",
      label: "Final result",
      value: project.liveUrl
        ? `Published and reachable at ${project.liveUrl}`
        : "No live deployment is linked for this project.",
      published: Boolean(project.liveUrl),
    },
  ];

  const documented = sections.filter((section) => section.published).length;

  const toggle = (id: string) =>
    setOpen((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );

  return (
    <div
      className="overflow-hidden rounded-2xl border border-white/12 bg-[#0b0d09]/80"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(197,255,69,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(197,255,69,0.055) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    >
      <div className="flex flex-col gap-3 border-b border-white/10 bg-black/25 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[9px] tracking-[0.22em] text-lime/80 uppercase">
            Blueprint
          </span>
          <span className="h-px w-8 bg-white/20" aria-hidden="true" />
          <span className="font-mono text-[9px] text-white/40">
            {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous project"
            className="grid size-7 place-items-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-lime/40 hover:text-lime"
          >
            <ArrowLeft className="size-3" strokeWidth={2} />
          </button>
          <label className="sr-only" htmlFor="blueprint-project">
            Choose a project
          </label>
          <select
            id="blueprint-project"
            value={project.slug}
            onChange={(event) => {
              setSlug(event.target.value);
              setOpen(["overview"]);
            }}
            className="h-8 max-w-[13rem] rounded-full border border-white/15 bg-[#101208] px-3 text-[11px] text-white outline-none focus:border-lime/50"
          >
            {projects.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next project"
            className="grid size-7 place-items-center rounded-full border border-white/15 text-white/60 transition-colors hover:border-lime/40 hover:text-lime"
          >
            <ArrowRight className="size-3" strokeWidth={2} />
          </button>
        </div>
      </div>

      <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-white/15 bg-black/40">
            <Image
              src={project.images[0]}
              alt={`${project.name} preview`}
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_45%,rgba(197,255,69,0.09))]" />
            <span className="absolute top-2 left-2 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[8px] tracking-[0.16em] text-lime/80 uppercase">
              {project.category}
            </span>
          </div>

          <h3 className="mt-3 text-[1.2rem] leading-tight text-white">{project.name}</h3>
          <p className="mt-1 text-[11px] leading-relaxed text-white/50">{project.description}</p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-lime/30 bg-lime/10 px-2 py-0.5 text-[9px] text-lime">
              {statusLabel[project.status]}
            </span>
            <span className="rounded-full border border-white/15 px-2 py-0.5 text-[9px] text-white/50">
              {documented} of {sections.length} sections documented
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                className={expButtonPrimary}
              >
                <ExternalLink className="size-3.5" strokeWidth={2} />
                Open the live site
              </a>
            ) : null}
            <Link href={`/projects/${project.slug}`} className={expButton}>
              Case study
              <ArrowUpRight className="size-3.5" strokeWidth={2} />
            </Link>
          </div>

          <p className="mt-4 border-t border-white/10 pt-3 text-[10px] leading-relaxed text-white/35">
            Blueprint sections are only filled from published content. Anything
            not documented says “Details coming soon” rather than guessing at a
            process, stack or decision.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-[110px_1fr]">
          <ol aria-label="Blueprint stages" className="hidden gap-1 sm:grid">
            {sections.map((section, stageIndex) => {
              const isOpen = open.includes(section.id);
              return (
                <li key={section.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen((current) =>
                        current.includes(section.id) ? current : [...current, section.id],
                      );
                    }}
                    className={cn(
                      "flex w-full items-center gap-1.5 rounded px-1.5 py-1 text-left transition-colors",
                      isOpen ? "bg-lime/10 text-lime" : "text-white/45 hover:text-white/80",
                    )}
                  >
                    <span className="font-mono text-[8px]">{String(stageIndex + 1).padStart(2, "0")}</span>
                    <span className="truncate text-[9px]">{section.label}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="space-y-1.5">
            {sections.map((section, stageIndex) => {
              const isOpen = open.includes(section.id);
              return (
                <div
                  key={section.id}
                  className="overflow-hidden rounded-lg border border-white/12 bg-black/30"
                >
                  <button
                    type="button"
                    onClick={() => toggle(section.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left transition-colors hover:bg-white/[0.04]"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="font-mono text-[8.5px] text-lime/60">
                        {String(stageIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="truncate text-[11.5px] text-white">{section.label}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-2">
                      {section.published ? (
                        <Check className="size-3 text-lime" strokeWidth={2.4} />
                      ) : (
                        <CircleDashed className="size-3 text-white/30" strokeWidth={2} />
                      )}
                      <ChevronDown
                        className={cn(
                          "size-3.5 text-white/40 transition-transform",
                          isOpen && "rotate-180",
                        )}
                        strokeWidth={2}
                      />
                    </span>
                  </button>

                  {isOpen ? (
                    <div className="border-t border-white/8 px-3 py-2.5">
                      {section.published ? (
                        <>
                          <p className="text-[11px] leading-relaxed text-white/65">
                            {section.value}
                          </p>
                          {section.id === "result" && project.liveUrl ? (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="mt-2 inline-flex items-center gap-1 font-mono text-[9.5px] text-lime hover:underline"
                            >
                              {project.liveUrl}
                              <ArrowUpRight className="size-3" strokeWidth={2} />
                            </a>
                          ) : null}
                        </>
                      ) : (
                        <div className="flex items-start gap-2">
                          <ExpLabel>Details coming soon</ExpLabel>
                        </div>
                      )}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
