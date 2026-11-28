"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Grid2X2,
  Orbit,
  RotateCcw,
  Search,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { projects } from "@/data/projects";
import { ExpChip, ExpEmpty, expButton, expButtonPrimary, expInput } from "@/components/experiences/primitives";
import { cn } from "@/lib/utils";

const rings = [
  { rx: 0.26, ry: 0.22, speed: 0.1, direction: 1 },
  { rx: 0.35, ry: 0.3, speed: 0.07, direction: -1 },
  { rx: 0.41, ry: 0.37, speed: 0.052, direction: 1 },
];

const seed = (index: number) => index * 2.39996;

export function ProjectUniverse() {
  const reduced = useReducedMotion();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [view, setView] = useState<"universe" | "grid">("universe");
  const [selected, setSelected] = useState<string | null>(null);
  const planetRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const categories = useMemo(
    () => Array.from(new Set(projects.map((project) => project.category))),
    [],
  );

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = category === "all" || project.category === category;
      const matchesTerm =
        !term ||
        `${project.name} ${project.category} ${project.description}`
          .toLowerCase()
          .includes(term);
      return matchesCategory && matchesTerm;
    });
  }, [category, query]);

  const selectedProject = selected
    ? projects.find((project) => project.slug === selected) ?? null
    : null;

  useEffect(() => {
    if (!selected) return;
    if (!visible.some((project) => project.slug === selected)) setSelected(null);
  }, [selected, visible]);

  useEffect(() => {
    const elements = planetRefs.current;
    const place = (element: HTMLButtonElement, index: number, angle: number) => {
      const ring = rings[index % rings.length];
      element.style.left = `${50 + Math.cos(angle) * ring.rx * 100}%`;
      element.style.top = `${50 + Math.sin(angle) * ring.ry * 100}%`;
    };

    if (reduced) {
      elements.slice(0, visible.length).forEach((element, index) => {
        if (element) place(element, index, seed(index));
      });
      return;
    }

    let frame = 0;
    let last = 0;
    const start = performance.now();

    const tick = (now: number) => {
      if (now - last > 33) {
        last = now;
        const time = (now - start) / 1000;
        elements.slice(0, visible.length).forEach((element, index) => {
          if (!element) return;
          const ring = rings[index % rings.length];
          place(element, index, seed(index) + time * ring.speed * ring.direction);
        });
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reduced, visible.length]);

  const reset = () => {
    setQuery("");
    setCategory("all");
    setSelected(null);
    setView("universe");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-ash/60"
            strokeWidth={1.9}
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects…"
            aria-label="Search projects"
            className={cn(expInput, "pl-9")}
          />
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <div className="flex overflow-hidden rounded-full border border-white/12">
            <button
              type="button"
              onClick={() => setView("universe")}
              aria-pressed={view === "universe"}
              className={cn(
                "inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[10.5px] transition-colors",
                view === "universe" ? "bg-lime text-ink" : "text-ash hover:text-bone",
              )}
            >
              <Orbit className="size-3" strokeWidth={1.9} />
              Universe
            </button>
            <button
              type="button"
              onClick={() => setView("grid")}
              aria-pressed={view === "grid"}
              className={cn(
                "inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[10.5px] transition-colors",
                view === "grid" ? "bg-lime text-ink" : "text-ash hover:text-bone",
              )}
            >
              <Grid2X2 className="size-3" strokeWidth={1.9} />
              Grid
            </button>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-2.5 py-1.5 text-[10.5px] text-ash transition-colors hover:border-lime/40 hover:text-bone"
          >
            <RotateCcw className="size-3" strokeWidth={1.9} />
            Reset
          </button>
        </div>
      </div>

      <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 py-0.5">
        <ExpChip active={category === "all"} onClick={() => setCategory("all")}>
          All categories
        </ExpChip>
        {categories.map((item) => (
          <ExpChip
            key={item}
            active={category === item}
            onClick={() => setCategory(item)}
          >
            {item}
          </ExpChip>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_310px]">
        <div>
          {visible.length === 0 ? (
            <div className="grid h-[22rem] place-items-center rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center">
              <div>
                <p className="text-[13px] text-bone">No project matches that.</p>
                <p className="mt-1 text-[12px] text-ash">
                  Try a different term, or reset the universe.
                </p>
                <button type="button" onClick={reset} className={cn(expButtonPrimary, "mt-4")}>
                  Reset filters
                </button>
              </div>
            </div>
          ) : view === "universe" ? (
            <div className="relative h-[24rem] overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(70%_70%_at_50%_45%,rgba(167,139,250,0.12),transparent_65%),radial-gradient(50%_50%_at_50%_50%,rgba(197,255,69,0.06),transparent_70%)] sm:h-[30rem]">
              <div aria-hidden="true" className="grid-backdrop absolute inset-0 opacity-40" />

              {rings.map((ring, index) => (
                <div
                  key={index}
                  aria-hidden="true"
                  className={cn(
                    "absolute rounded-[50%] border",
                    index === 1 ? "border-dashed border-violet/15" : "border-white/8",
                  )}
                  style={{
                    left: `${50 - ring.rx * 100}%`,
                    top: `${50 - ring.ry * 100}%`,
                    width: `${ring.rx * 200}%`,
                    height: `${ring.ry * 200}%`,
                  }}
                />
              ))}

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="grid size-16 place-items-center rounded-full border border-lime/30 bg-[radial-gradient(circle_at_35%_30%,#e6ff9a,#8fbf1f_58%,#3f5a0c)] text-center shadow-[0_0_60px_-10px_rgba(197,255,69,0.5)] sm:size-20">
                  <div>
                    <p className="font-display text-[1.3rem] leading-none font-semibold text-[#1a2208] sm:text-[1.6rem]">
                      {visible.length}
                    </p>
                    <p className="mt-0.5 font-mono text-[6.5px] tracking-[0.14em] text-[#1a2208]/70 uppercase">
                      Projects
                    </p>
                  </div>
                </div>
              </div>

              {visible.map((project, index) => {
                const active = selected === project.slug;
                return (
                  <button
                    key={project.slug}
                    ref={(element) => {
                      planetRefs.current[index] = element;
                    }}
                    type="button"
                    onClick={() => setSelected(active ? null : project.slug)}
                    aria-pressed={active}
                    aria-label={`${project.name} — ${project.category}`}
                    title={project.name}
                    style={{
                      left: `${50 + Math.cos(seed(index)) * rings[index % rings.length].rx * 100}%`,
                      top: `${50 + Math.sin(seed(index)) * rings[index % rings.length].ry * 100}%`,
                    }}
                    className={cn(
                      "group absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border transition-[box-shadow,border-color] duration-300 sm:size-10",
                      project.accent === "lime"
                        ? "border-lime/40 bg-[radial-gradient(circle_at_34%_28%,#dcffa0,#9bcf28_55%,#405b0c)]"
                        : "border-violet/40 bg-[radial-gradient(circle_at_34%_28%,#d8c8ff,#8b6cf0_55%,#3b2a75)]",
                      active
                        ? "z-10 ring-2 ring-bone/70 ring-offset-2 ring-offset-[#10110f]"
                        : "hover:ring-1 hover:ring-white/40",
                    )}
                  >
                    <span className="font-mono text-[8.5px] text-black/55">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="pointer-events-none absolute top-full left-1/2 mt-1 w-max max-w-[9rem] -translate-x-1/2 truncate rounded bg-black/70 px-1.5 py-0.5 text-[9px] text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      {project.name}
                    </span>
                  </button>
                );
              })}

              <p className="absolute bottom-3 left-3 flex items-center gap-1.5 font-mono text-[9px] tracking-[0.16em] text-white/45 uppercase">
                <Sparkles className="size-3 text-lime/70" strokeWidth={2} />
                Click a planet to inspect it
              </p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((project) => (
                <article
                  key={project.slug}
                  className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink-raise">
                    <Image
                      src={project.images[0]}
                      alt={`${project.name} preview`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-3">
                    <p className="font-mono text-[8.5px] tracking-[0.16em] text-lime/80 uppercase">
                      {project.category}
                    </p>
                    <h3 className="mt-1 text-[13px] leading-tight text-bone">
                      {project.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 flex-1 text-[11px] leading-relaxed text-ash">
                      {project.description}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="text-[10.5px] text-bone/80 hover:text-lime"
                      >
                        Case study
                      </Link>
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1 text-[10.5px] text-lime"
                        >
                          Live site
                          <ArrowUpRight className="size-3" strokeWidth={2} />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          {selectedProject ? (
            <div className="overflow-hidden rounded-2xl border border-white/12 bg-white/[0.02]">
              <div className="relative aspect-[16/10] w-full bg-ink-raise">
                <Image
                  src={selectedProject.images[0]}
                  alt={`${selectedProject.name} preview`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 310px"
                  className="object-cover"
                />
              </div>
              <div className="p-3.5">
                <p className="font-mono text-[8.5px] tracking-[0.18em] text-lime/80 uppercase">
                  {selectedProject.category}
                </p>
                <h3 className="mt-1 text-[1rem] leading-tight text-bone">
                  {selectedProject.name}
                </h3>
                <p className="mt-2 text-[11.5px] leading-relaxed text-ash">
                  {selectedProject.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedProject.liveUrl ? (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={expButtonPrimary}
                    >
                      Live demo
                      <ArrowUpRight className="size-3.5" strokeWidth={2.2} />
                    </a>
                  ) : null}
                  <Link href={`/projects/${selectedProject.slug}`} className={expButton}>
                    Case study
                  </Link>
                </div>
                <p className="mt-3 border-t border-white/8 pt-2.5 text-[10px] leading-relaxed text-ash/60">
                  GitHub links appear only where a real repository exists. None of
                  these twelve projects has a published repository linked yet.
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
              <ExpEmpty>
                Select a planet to see its real screenshot, description and live
                link. On a low-powered device, switch to Grid for a plain gallery.
              </ExpEmpty>
              <div className="mt-3 flex items-center gap-2 text-[10.5px] text-ash/60">
                <Orbit className="size-3.5 text-lime" strokeWidth={1.9} />
                {visible.length} of {projects.length} projects shown
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
