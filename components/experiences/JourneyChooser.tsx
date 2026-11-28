"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
  Layers,
  Mail,
  Route,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { journeyPaths, type JourneyPath } from "@/data/experiences";
import { personal } from "@/data/personal";
import { projects } from "@/data/projects";
import { categoryLabel, skills } from "@/data/skills";
import { expButton } from "@/components/experiences/primitives";
import { cn } from "@/lib/utils";

const iconMap: Record<JourneyPath["icon"], LucideIcon> = {
  code: Code2,
  layers: Layers,
  sparkles: Sparkles,
  route: Route,
  mail: Mail,
};

export function JourneyChooser() {
  const [selected, setSelected] = useState<string | null>(null);
  const path = journeyPaths.find((item) => item.id === selected) ?? null;

  if (!path) {
    return (
      <div>
        <p className="text-[12.5px] leading-relaxed text-ash">
          Pick what you came for. Each route is a short path through the same
          portfolio — nothing is hidden behind it.
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {journeyPaths.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item.id)}
                className="group flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-left transition-colors hover:border-lime/40 hover:bg-white/[0.04]"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-lime/25 bg-lime/10 text-lime">
                  <Icon className="size-4" strokeWidth={1.8} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] leading-snug text-bone">
                    {item.label}
                  </span>
                  <span className="mt-1 block text-[10.5px] leading-relaxed text-ash">
                    {item.description}
                  </span>
                </span>
                <ArrowUpRight
                  className="mt-1 size-3.5 shrink-0 text-ash/50 transition-colors group-hover:text-lime"
                  strokeWidth={1.9}
                />
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const recommended = path.projectSlugs.flatMap((slug) => {
    const project = projects.find((item) => item.slug === slug);
    return project ? [project] : [];
  });

  const relatedSkills = skills.filter((skill) =>
    path.skillCategories.includes(skill.category),
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setSelected(null)}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 text-[10.5px] text-ash transition-colors hover:border-lime/40 hover:text-bone"
        >
          <ArrowLeft className="size-3" strokeWidth={2} />
          All routes
        </button>
        <span className="font-mono text-[9px] tracking-[0.2em] text-lime/70 uppercase">
          Your route
        </span>
      </div>

      <h3 className="mt-3 text-[clamp(1.3rem,2.6vw,1.8rem)] leading-tight text-bone">
        {path.label}
      </h3>
      <p className="mt-2 max-w-2xl text-[12.5px] leading-relaxed text-ash">
        {path.result}
      </p>

      {path.id === "contact" && personal.email ? (
        <a
          href={`mailto:${personal.email}`}
          className="mt-3 inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-[12px] font-medium text-ink"
        >
          <Mail className="size-3.5" strokeWidth={2} />
          {personal.email}
        </a>
      ) : null}

      <div className="mt-5">
        <p className="font-mono text-[9px] tracking-[0.2em] text-ash/70 uppercase">
          Next steps
        </p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {path.sections.map((section) => (
            <Link
              key={section.href + section.label}
              href={section.href}
              className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 transition-colors hover:border-lime/40"
            >
              <span>
                <span className="block text-[12px] text-bone">{section.label}</span>
                <span className="block text-[10px] text-ash/70">{section.hint}</span>
              </span>
              <ArrowUpRight
                className="size-3.5 shrink-0 text-ash/60 transition-colors group-hover:text-lime"
                strokeWidth={1.9}
              />
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <p className="font-mono text-[9px] tracking-[0.2em] text-ash/70 uppercase">
          Projects to start with
        </p>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          {recommended.map((project) => (
            <article
              key={project.slug}
              className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]"
            >
              <div className="relative aspect-[16/10] bg-ink-raise">
                <Image
                  src={project.images[0]}
                  alt={`${project.name} preview`}
                  fill
                  sizes="(max-width: 640px) 100vw, 220px"
                  className="object-cover"
                />
              </div>
              <div className="p-2.5">
                <p className="truncate text-[11.5px] text-bone">{project.name}</p>
                <p className="truncate text-[9.5px] text-ash/70">{project.category}</p>
                <div className="mt-2 flex items-center gap-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-[10px] text-bone/80 hover:text-lime"
                  >
                    Case study
                  </Link>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-0.5 text-[10px] text-lime"
                    >
                      Live
                      <ArrowUpRight className="size-2.5" strokeWidth={2.2} />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <p className="font-mono text-[9px] tracking-[0.2em] text-ash/70 uppercase">
          Skills in this area
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {relatedSkills.map((skill) => (
            <span
              key={skill.name}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10.5px] text-bone/80",
              )}
            >
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full"
                style={{ backgroundColor: skill.color }}
              />
              {skill.name}
            </span>
          ))}
        </div>
        <p className="mt-2 text-[10px] text-ash/60">
          Grouped as {path.skillCategories.map((category) => categoryLabel[category]).join(", ")} —
          no scores, no invented years.
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2 border-t border-white/8 pt-4">
        <Link href="/" className={expButton}>
          Back to the portfolio
        </Link>
        <button type="button" onClick={() => setSelected(null)} className={expButton}>
          Choose another route
        </button>
      </div>
    </div>
  );
}
