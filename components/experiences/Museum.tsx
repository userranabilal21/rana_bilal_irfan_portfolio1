"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Boxes,
  Layers,
  MousePointer2,
  Sparkles,
  Type,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { achievementStats, accomplishments } from "@/data/achievements";
import { museumRooms, type MuseumRoom } from "@/data/experiences";
import { milestones, stateLabel } from "@/data/experience";
import { projects, type Project } from "@/data/projects";
import {
  categoryAccent,
  categoryLabel,
  skills,
  type SkillCategoryId,
} from "@/data/skills";
import { ExpPill, expButtonPrimary } from "@/components/experiences/primitives";
import { EASE } from "@/lib/constants";
import { cn } from "@/lib/utils";

const experimentRooms = [
  {
    id: "geometry",
    title: "Interactive geometry",
    note: "A draggable mesh with swappable geometry, material and accent colour.",
    icon: Boxes,
  },
  {
    id: "dot-field",
    title: "Dot field",
    note: "A cursor-lit dot grid built from one radial gradient — no images.",
    icon: MousePointer2,
  },
  {
    id: "kinetic-type",
    title: "Kinetic type",
    note: "Looping display type driven by a single CSS transform, paused on hover.",
    icon: Type,
  },
  {
    id: "shader",
    title: "Shader study",
    note: "A pure CSS gradient orb in motion, with no texture involved.",
    icon: Sparkles,
  },
];

const skillOrder: SkillCategoryId[] = [
  "frontend",
  "backend",
  "database",
  "creative",
  "tools",
  "interests",
];

export function Museum() {
  const reduced = useReducedMotion();
  const [room, setRoom] = useState<MuseumRoom["id"]>("projects");
  const [preview, setPreview] = useState<Project | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  const currentRoom = museumRooms.find((item) => item.id === room) ?? museumRooms[0];

  useEffect(() => {
    if (!preview) return;
    restoreRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => closeRef.current?.focus(), 60);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      restoreRef.current?.focus?.();
    };
  }, [preview]);

  return (
    <div>
      <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 py-0.5">
        {museumRooms.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setRoom(item.id)}
            aria-pressed={room === item.id}
            className={cn(
              "inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-[10.5px] transition-colors",
              room === item.id
                ? "border-lime/50 bg-lime/12 text-bone"
                : "border-white/12 text-ash hover:border-white/25 hover:text-bone",
            )}
          >
            <span className="font-mono text-[8.5px] text-lime/70">
              {String(index + 1).padStart(2, "0")}
            </span>
            {item.title}
          </button>
        ))}
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(80%_60%_at_50%_0%,rgba(255,255,255,0.04),transparent_70%)]">
        <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
          <div>
            <p className="font-mono text-[8.5px] tracking-[0.22em] text-lime/70 uppercase">
              {currentRoom.eyebrow}
            </p>
            <h3 className="mt-1 text-[1.05rem] leading-tight text-bone">{currentRoom.title}</h3>
          </div>
          <span className="font-mono text-[9px] text-ash/45">
            {String(museumRooms.findIndex((item) => item.id === room) + 1).padStart(2, "0")} / 05
          </span>
        </div>

        <p className="px-4 pt-3 text-[11.5px] leading-relaxed text-ash">
          {currentRoom.description}
        </p>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={room}
            initial={reduced ? undefined : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="p-4"
          >
            {room === "projects" ? (
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {projects.map((project, index) => (
                  <button
                    key={project.slug}
                    type="button"
                    onClick={() => setPreview(project)}
                    className="group overflow-hidden rounded-lg border border-white/10 bg-white/[0.02] p-1.5 text-left transition-colors hover:border-lime/40"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded bg-ink-raise">
                      <Image
                        src={project.images[0]}
                        alt={`${project.name} exhibit`}
                        fill
                        sizes="(max-width: 640px) 45vw, 220px"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                      <span className="absolute top-1 left-1 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[7.5px] text-white/70">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-1.5 truncate px-0.5 text-[10.5px] text-bone">{project.name}</p>
                    <p className="truncate px-0.5 text-[8.5px] text-ash/60">{project.category}</p>
                  </button>
                ))}
              </div>
            ) : null}

            {room === "skills" ? (
              <div className="grid gap-2.5 sm:grid-cols-2">
                {skillOrder.map((category) => {
                  const grouped = skills.filter((skill) => skill.category === category);
                  return (
                    <div
                      key={category}
                      className="rounded-lg border border-white/8 bg-white/[0.02] p-3"
                      style={{ borderLeft: `2px solid ${categoryAccent[category]}` }}
                    >
                      <div className="flex items-center justify-between">
                        <p
                          className="font-mono text-[8.5px] tracking-[0.18em] uppercase"
                          style={{ color: categoryAccent[category] }}
                        >
                          {categoryLabel[category]}
                        </p>
                        <span className="font-mono text-[8.5px] text-ash/40">
                          {String(grouped.length).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="mt-2 font-display text-[13px] leading-relaxed text-bone/85">
                        {grouped.map((skill) => skill.name).join("  ·  ")}
                      </p>
                    </div>
                  );
                })}
              </div>
            ) : null}

            {room === "achievements" ? (
              <div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {achievementStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-white/8 bg-white/[0.02] p-3"
                    >
                      <p className="font-display text-[1.7rem] leading-none font-semibold text-lime">
                        {stat.value}
                        {stat.suffix ?? ""}
                      </p>
                      <p className="mt-1 text-[10.5px] text-bone">{stat.label}</p>
                      <p className="mt-0.5 text-[8.5px] leading-snug text-ash/60">{stat.note}</p>
                    </div>
                  ))}
                </div>

                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {accomplishments.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-lg border border-white/8 bg-white/[0.02] p-3"
                    >
                      <p className="text-[11.5px] leading-snug text-bone">{item.title}</p>
                      <p className="mt-1 text-[10.5px] leading-relaxed text-ash">{item.detail}</p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/10 px-1.5 py-0.5 text-[8px] text-ash/70"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {room === "experiments" ? (
              <div className="grid gap-2 sm:grid-cols-2">
                {experimentRooms.map((experiment) => (
                  <div
                    key={experiment.id}
                    className="group rounded-lg border border-white/8 bg-white/[0.02] p-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid size-7 place-items-center rounded-md border border-white/10 bg-white/[0.04] text-lime">
                        <experiment.icon className="size-3.5" strokeWidth={1.7} />
                      </span>
                      <ExpPill>Study</ExpPill>
                    </div>
                    <p className="mt-2.5 text-[11.5px] text-bone">{experiment.title}</p>
                    <p className="mt-1 text-[10.5px] leading-relaxed text-ash">{experiment.note}</p>
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <Link href="/projects#playground" className={expButtonPrimary}>
                    <Layers className="size-3.5" strokeWidth={2} />
                    Open the live playground
                  </Link>
                </div>
              </div>
            ) : null}

            {room === "learning" ? (
              <ol className="relative space-y-2 border-l border-white/10 pl-4">
                {milestones.map((milestone) => (
                  <li key={milestone.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-2.5 -left-[21px] size-2 rounded-full",
                        milestone.state === "upcoming"
                          ? "bg-violet"
                          : milestone.state === "ongoing"
                            ? "bg-lime"
                            : "bg-white/40",
                      )}
                    />
                    <div className="rounded-lg border border-white/8 bg-white/[0.02] p-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[8px] tracking-[0.16em] text-ash/60 uppercase">
                          {milestone.phase}
                        </span>
                        <span
                          className={cn(
                            "rounded-full border px-1.5 py-0.5 text-[8px]",
                            milestone.state === "upcoming"
                              ? "border-violet/30 text-violet"
                              : "border-white/12 text-ash",
                          )}
                        >
                          {stateLabel[milestone.state]}
                        </span>
                      </div>
                      <p className="mt-1 text-[11.5px] text-bone">{milestone.title}</p>
                      <p className="mt-1 text-[10.5px] leading-relaxed text-ash">
                        {milestone.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {preview ? (
          <motion.div
            initial={reduced ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-[96] flex items-center justify-center bg-[#050604]/95 p-4 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label={`${preview.name} exhibit`}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setPreview(null);
            }}
          >
            <motion.div
              initial={reduced ? undefined : { opacity: 0, scale: 0.98, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="relative max-h-full w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0b0d09]"
            >
              <button
                ref={closeRef}
                type="button"
                onClick={() => setPreview(null)}
                aria-label="Close exhibit"
                className="absolute top-3 right-3 z-10 grid size-8 place-items-center rounded-full border border-white/20 bg-black/60 text-white transition-colors hover:border-lime/50 hover:text-lime"
              >
                <X className="size-4" strokeWidth={2} />
              </button>

              <div className="relative aspect-[16/10] w-full bg-black/40">
                <Image
                  src={preview.images[0]}
                  alt={`${preview.name} full exhibit`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain"
                  priority
                />
              </div>

              <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-[8.5px] tracking-[0.2em] text-lime/80 uppercase">
                    {preview.category}
                  </p>
                  <h3 className="mt-1 text-[1.2rem] leading-tight text-bone">{preview.name}</h3>
                  <p className="mt-1.5 max-w-xl text-[11.5px] leading-relaxed text-ash">
                    {preview.description}
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">
                  {preview.liveUrl ? (
                    <a
                      href={preview.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={expButtonPrimary}
                    >
                      Live site
                      <ArrowUpRight className="size-3.5" strokeWidth={2.2} />
                    </a>
                  ) : null}
                  <Link href={`/projects/${preview.slug}`} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-[12px] text-bone">
                    Case study
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
