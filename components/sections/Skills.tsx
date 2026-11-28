"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { SceneFallback } from "@/components/ui/SceneFallback";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillCard } from "@/components/ui/SkillCard";
import { DeferredScene } from "@/components/ui/DeferredScene";
import { SkillsMarquee } from "@/components/ui/SkillsMarquee";
import {
  categoryAccent,
  categoryLabel,
  skillCategories,
  skills,
  type Skill,
  type SkillCategoryId,
} from "@/data/skills";
import { getProjectHref, projects } from "@/data/projects";
import { shell, sectionPadding } from "@/lib/constants";
import { cn } from "@/lib/utils";

const TechStackSpheres = dynamic(
  () => import("@/components/canvas/TechStackSpheres"),
  {
    ssr: false,
    loading: () => <SceneFallback label="Building constellation" />,
  },
);

type Filter = SkillCategoryId | "all";

/** "React.js" and "React" should match across skills and project stacks. */
const normalizeTech = (value: string) =>
  value.toLowerCase().replace(/\.js\b/g, "").replace(/\s+/g, " ").trim();

type SkillsProps = {
  preview?: boolean;
  /** `h1` when this section is the page's primary title (see /skills). */
  headingAs?: "h1" | "h2";
};

export function Skills({ preview = false, headingAs = "h2" }: SkillsProps) {
  const [filter, setFilter] = useState<Filter>("all");
  const [hovered, setHovered] = useState<Skill | null>(null);

  // The homepage preview stays light: a cross-section of the stack, no WebGL
  // constellation and no filters. The full page keeps everything.
  const visibleSkills = preview
    ? skills.slice(0, 8)
    : filter === "all"
      ? skills
      : skills.filter((skill) => skill.category === filter);

  // Technologies link back to the projects that actually use them.
  const relatedProjects = hovered
    ? projects
        .filter((project) =>
          project.tech.some(
            (tech) => normalizeTech(tech) === normalizeTech(hovered.name),
          ),
        )
        .slice(0, 3)
    : [];

  // Clearing the hovered node on filter change stops the detail panel from
  // describing a technology that is no longer in the constellation.
  const selectFilter = (next: Filter) => {
    setFilter(next);
    setHovered(null);
  };

  return (
    <section
      id="skills"
      className={cn(
        "relative scroll-mt-24 border-y border-white/8 bg-ink-soft/30",
        sectionPadding,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_50%_at_80%_0%,rgba(167,139,250,0.07),transparent_70%)]"
        aria-hidden="true"
      />

      <div className={cn(shell, "relative")}>
        <SectionHeading
          as={headingAs}
          index="02"
          eyebrow="Technology & skills"
          title={
            <>
              A full-stack toolkit for{" "}
              <span className="text-gradient">products that ship.</span>
            </>
          }
          description="The technologies I work with, grouped by where they sit in the stack. Filter the list or open a node to read more."
          action={
            preview ? (
              <Link
                href="/skills"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[12.5px] text-bone transition-colors hover:border-lime/40 hover:bg-white/[0.04]"
              >
                View all skills
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.8}
                />
              </Link>
            ) : (
              <div className="flex items-center gap-2 text-[11px] text-ash">
                <span className="size-1.5 rounded-full bg-lime" />
                {visibleSkills.length} technologies
              </div>
            )
          }
        />

        <SkillsMarquee />

        {!preview ? (
          <>
        <div
          className="no-scrollbar mt-9 -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1"
          role="tablist"
          aria-label="Filter technologies by category"
        >
          {skillCategories.map((category) => {
            const active = filter === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectFilter(category.id)}
                className={cn(
                  "relative shrink-0 rounded-full border px-4 py-2 text-[12px] transition-colors duration-300",
                  active
                    ? "border-lime/50 text-ink"
                    : "border-white/10 text-ash hover:border-white/25 hover:text-bone",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="skill-filter-pill"
                    className="absolute inset-0 rounded-full bg-lime"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10">{category.short}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 hidden lg:block">
          <div className="relative h-[34rem] overflow-hidden rounded-[1.8rem] border border-white/10 bg-[radial-gradient(120%_100%_at_50%_0%,rgba(197,255,69,0.05),transparent_60%)]">
            <DeferredScene className="size-full" fallback={null}>
              <TechStackSpheres
                skills={visibleSkills}
                hoveredSkill={hovered}
                onHover={setHovered}
              />
            </DeferredScene>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6">
              <div className="max-w-sm">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={hovered?.name ?? "idle"}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                  >
                    <p className="text-[10px] tracking-[0.22em] text-ash uppercase">
                      {hovered ? categoryLabel[hovered.category] : "Interaction"}
                    </p>
                    <p className="mt-1.5 font-display text-xl leading-none tracking-[-0.02em]">
                      {hovered?.name ?? "Hover a node"}
                    </p>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-ash">
                      {hovered?.note ?? "Each sphere is a technology in the stack."}
                    </p>
                    {relatedProjects.length > 0 ? (
                      <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10.5px] text-ash/80">
                        <span className="tracking-[0.14em] uppercase">Used in</span>
                        {relatedProjects.map((project) => (
                          <Link
                            key={project.slug}
                            href={getProjectHref(project.slug)}
                            className="rounded-full border border-white/10 px-2 py-0.5 text-bone/70 transition-colors hover:border-lime/40 hover:text-lime"
                          >
                            {project.name}
                          </Link>
                        ))}
                      </p>
                    ) : null}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center gap-4 text-[10px] text-ash/70">
                {(Object.keys(categoryAccent) as SkillCategoryId[]).map(
                  (category) => (
                  <span key={category} className="flex items-center gap-1.5">
                    <span
                      className="size-1.5 rounded-full"
                      style={{ backgroundColor: categoryAccent[category] }}
                    />
                    {categoryLabel[category]}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
          </>
        ) : null}

        <ul
          className={cn(
            "mt-6 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2",
            preview ? "lg:grid-cols-4" : "lg:hidden",
          )}
        >
          {visibleSkills.map((skill, index) => (
            <SkillCard
              key={skill.name}
              skill={skill}
              accent={categoryAccent[skill.category]}
              index={index}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
