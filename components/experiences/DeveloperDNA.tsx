"use client";

import Link from "next/link";
import { ArrowUpRight, Check, List, Waypoints } from "lucide-react";
import { useMemo, useState } from "react";
import {
  categoryAccent,
  categoryLabel,
  skillCategories,
  skills,
  type SkillCategoryId,
} from "@/data/skills";
import { ExpChip, ExpEmpty, ExpLabel, expButton } from "@/components/experiences/primitives";
import { cn } from "@/lib/utils";

const HELIX_HEIGHT = 500;
const TURNS = 2.6;

function helixPath(offset: number): string {
  let path = "";
  for (let y = 0; y <= HELIX_HEIGHT; y += 5) {
    const x = 100 + Math.sin((y / HELIX_HEIGHT) * Math.PI * 2 * TURNS + offset) * 46;
    path += `${y === 0 ? "M" : "L"}${x.toFixed(1)} ${y}`;
  }
  return path;
}

const rungs = Array.from({ length: 27 }, (_, index) => {
  const y = 14 + index * ((HELIX_HEIGHT - 28) / 26);
  const phase = (y / HELIX_HEIGHT) * Math.PI * 2 * TURNS;
  return {
    y,
    x1: 100 + Math.sin(phase) * 46,
    x2: 100 + Math.sin(phase + Math.PI) * 46,
    opacity: 0.12 + Math.abs(Math.cos(phase)) * 0.28,
  };
});

const strandA = helixPath(0);
const strandB = helixPath(Math.PI);

export function DeveloperDNA() {
  const [filter, setFilter] = useState<SkillCategoryId | "all">("all");
  const [selected, setSelected] = useState<string | null>(skills[0]?.name ?? null);
  const [view, setView] = useState<"strands" | "list">("strands");

  const visible = useMemo(
    () => skills.filter((skill) => filter === "all" || skill.category === filter),
    [filter],
  );

  const activeSkill = visible.find((skill) => skill.name === selected) ?? null;

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 py-0.5">
          {skillCategories.map((category) => (
            <ExpChip
              key={category.id}
              active={filter === category.id}
              onClick={() => {
                setFilter(category.id);
                setSelected(null);
              }}
            >
              {category.short}
            </ExpChip>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <span className="mr-1 font-mono text-[10px] text-ash/60">
            {visible.length} skills
          </span>
          <button
            type="button"
            onClick={() => setView("strands")}
            aria-pressed={view === "strands"}
            className={cn(
              "grid size-8 place-items-center rounded-full border transition-colors",
              view === "strands"
                ? "border-lime/50 bg-lime/15 text-lime"
                : "border-white/12 text-ash hover:text-bone",
            )}
            aria-label="Strand view"
          >
            <Waypoints className="size-3.5" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            onClick={() => setView("list")}
            aria-pressed={view === "list"}
            className={cn(
              "grid size-8 place-items-center rounded-full border transition-colors",
              view === "list"
                ? "border-lime/50 bg-lime/15 text-lime"
                : "border-white/12 text-ash hover:text-bone",
            )}
            aria-label="Plain list view"
          >
            <List className="size-3.5" strokeWidth={1.8} />
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[230px_1fr] lg:gap-7">
        <div className="relative hidden overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(197,255,69,0.08),transparent_70%)] p-4 lg:block">
          <div className="flex items-center justify-between">
            <ExpLabel>Double helix</ExpLabel>
            <span className="font-mono text-[9px] text-lime/70">
              {skills.length} genes
            </span>
          </div>
          <svg
            viewBox={`0 0 ${200} ${HELIX_HEIGHT}`}
            className="mx-auto mt-2 h-[420px] w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="dna-lime" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c5ff45" stopOpacity="0.2" />
                <stop offset="45%" stopColor="#c5ff45" stopOpacity="1" />
                <stop offset="100%" stopColor="#c5ff45" stopOpacity="0.25" />
              </linearGradient>
              <linearGradient id="dna-violet" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.2" />
                <stop offset="55%" stopColor="#a78bfa" stopOpacity="1" />
                <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.25" />
              </linearGradient>
            </defs>

            {rungs.map((rung, index) => (
              <line
                key={index}
                x1={rung.x1}
                y1={rung.y}
                x2={rung.x2}
                y2={rung.y}
                stroke={index % 2 === 0 ? "#c5ff45" : "#a78bfa"}
                strokeOpacity={rung.opacity}
                strokeWidth="1.4"
              />
            ))}

            <path
              d={strandA}
              fill="none"
              stroke="url(#dna-lime)"
              strokeWidth="4"
              strokeLinecap="round"
              className="dna-strand"
            />
            <path
              d={strandB}
              fill="none"
              stroke="url(#dna-violet)"
              strokeWidth="4"
              strokeLinecap="round"
              className="dna-strand dna-strand-slow"
            />

            {rungs.map((rung, index) =>
              index % 3 === 0 ? (
                <circle
                  key={`dot-${index}`}
                  cx={index % 2 === 0 ? rung.x1 : rung.x2}
                  cy={rung.y}
                  r="2.6"
                  fill={index % 2 === 0 ? "#c5ff45" : "#a78bfa"}
                  opacity="0.9"
                />
              ) : null,
            )}
          </svg>
          <p className="mt-1 text-[10px] leading-relaxed text-ash/60">
            A strand per category, connected by the skills that hold them
            together.
          </p>
        </div>

        <div>
          {visible.length === 0 ? (
            <ExpEmpty>No skills in this category.</ExpEmpty>
          ) : view === "list" ? (
            <ul className="divide-y divide-white/8 overflow-hidden rounded-2xl border border-white/10">
              {visible.map((skill) => (
                <li key={skill.name} className="bg-white/[0.02] px-4 py-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[12.5px] text-bone">{skill.name}</p>
                    <span
                      className="shrink-0 rounded-full border px-2 py-0.5 text-[9px]"
                      style={{
                        borderColor: `${categoryAccent[skill.category]}44`,
                        color: categoryAccent[skill.category],
                      }}
                    >
                      {categoryLabel[skill.category]}
                    </span>
                  </div>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-ash">
                    {skill.note}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <div
              role="list"
              aria-label="Skills"
              className="grid grid-cols-2 gap-1.5 sm:grid-cols-2 xl:grid-cols-3"
            >
              {visible.map((skill) => {
                const isActive = selected === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    role="listitem"
                    aria-pressed={isActive}
                    title={skill.name}
                    onClick={() => setSelected(skill.name)}
                    className={cn(
                      "group flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-all duration-200",
                      isActive
                        ? "border-lime/45 bg-lime/10"
                        : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="size-2 shrink-0 rounded-full"
                      style={{
                        backgroundColor: skill.color,
                        boxShadow: isActive ? `0 0 12px ${skill.color}66` : undefined,
                      }}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[11.5px] text-bone">
                        {skill.name}
                      </span>
                      <span className="block truncate text-[9px] text-ash/60">
                        {categoryLabel[skill.category]}
                      </span>
                    </span>
                    {isActive ? (
                      <Check className="size-3 shrink-0 text-lime" strokeWidth={2.4} />
                    ) : null}
                  </button>
                );
              })}
            </div>
          )}

          <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
            {activeSkill ? (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="size-2.5 rounded-full"
                    style={{ backgroundColor: activeSkill.color }}
                    aria-hidden="true"
                  />
                  <h3 className="text-[1.05rem] text-bone">{activeSkill.name}</h3>
                  <span
                    className="rounded-full border px-2 py-0.5 text-[9.5px]"
                    style={{
                      borderColor: `${categoryAccent[activeSkill.category]}44`,
                      color: categoryAccent[activeSkill.category],
                    }}
                  >
                    {categoryLabel[activeSkill.category]}
                  </span>
                </div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-ash">
                  {activeSkill.note}
                </p>
                <div className="mt-3">
                  <ExpEmpty>
                    Project-by-project technology mapping has not been published
                    yet, so no specific project is claimed here. The full project
                    list is available if you want to see the work itself.
                  </ExpEmpty>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link href="/projects" className={expButton}>
                    Browse the projects
                    <ArrowUpRight className="size-3.5" strokeWidth={2} />
                  </Link>
                  <Link href="/skills" className={expButton}>
                    Skills page
                  </Link>
                </div>
              </>
            ) : (
              <p className="text-[12px] leading-relaxed text-ash">
                Select a skill to read what it is used for and where it fits in
                the stack.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
