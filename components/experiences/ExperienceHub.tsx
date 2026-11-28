"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Clock,
  Compass,
  DoorOpen,
  DraftingCompass,
  Dna,
  Landmark,
  Monitor,
  Orbit,
  Route,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Experience, ExperienceIcon, ExperienceId } from "@/data/experiences";
import { experiences } from "@/data/experiences";
import { BehindTheBuild } from "@/components/experiences/BehindTheBuild";
import { DesktopOS } from "@/components/experiences/DesktopOS";
import { DeveloperDNA } from "@/components/experiences/DeveloperDNA";
import { FutureScroll } from "@/components/experiences/FutureScroll";
import { JourneyChooser } from "@/components/experiences/JourneyChooser";
import { Museum } from "@/components/experiences/Museum";
import { ProjectUniverse } from "@/components/experiences/ProjectUniverse";
import { SecretRoom } from "@/components/experiences/SecretRoom";
import { TimeMachine } from "@/components/experiences/TimeMachine";
import { expButton, expButtonPrimary } from "@/components/experiences/primitives";
import { SceneFallback } from "@/components/ui/SceneFallback";
import { EASE, shell } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** The 3D workspace is only downloaded when someone actually opens it. */
const DigitalWorld = dynamic(
  () => import("@/components/experiences/DigitalWorld").then((m) => m.DigitalWorld),
  {
    ssr: false,
    loading: () => (
      <div className="h-[26rem] w-full sm:h-[32rem]">
        <SceneFallback label="Building the workspace" />
      </div>
    ),
  },
);

const iconMap: Record<ExperienceIcon, LucideIcon> = {
  monitor: Monitor,
  cube: Boxes,
  dna: Dna,
  route: Route,
  orbit: Orbit,
  blueprint: DraftingCompass,
  door: DoorOpen,
  clock: Clock,
  museum: Landmark,
  compass: Compass,
};

export function ExperienceHub() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<ExperienceId | null>(null);
  const [secretOpen, setSecretOpen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const current = active
    ? experiences.find((experience) => experience.id === active) ?? null
    : null;

  const open = useCallback(
    (id: ExperienceId) => {
      if (id === "secret") {
        setSecretOpen(true);
        return;
      }
      setActive(id);
    },
    [],
  );

  const close = useCallback(() => setActive(null), []);

  // Move the stage into view when an experience opens, so the first screen is
  // the experience rather than the bottom of the card grid.
  useEffect(() => {
    if (!active) return;
    const node = stageRef.current;
    if (!node) return;
    const timer = window.setTimeout(() => {
      node.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [active, reduced]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const quickSecret =
        (event.ctrlKey || event.metaKey) && event.shiftKey && event.key === ".";
      if (quickSecret) {
        event.preventDefault();
        setSecretOpen(true);
        return;
      }
      if (event.key === "Escape") {
        // A dialog (the command palette, the hidden room, a museum exhibit)
        // owns Escape while it is open; the hub only closes its own stage.
        if (document.querySelector('[aria-modal="true"]')) return;
        if (active) setActive(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, secretOpen]);

  // The hidden room is an overlay, not a stage, so it is skipped by the
  // previous/next walk — otherwise Next would reopen the modal forever.
  const sequence = experiences.filter((experience) => experience.id !== "secret");
  const position = current
    ? sequence.findIndex((experience) => experience.id === current.id)
    : -1;
  const previous = position > 0 ? sequence[position - 1] : null;
  const next =
    position >= 0 && position < sequence.length - 1 ? sequence[position + 1] : null;

  return (
    <div className="relative pb-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(80%_60%_at_50%_0%,rgba(197,255,69,0.07),transparent_70%)]"
      />

      <div className={cn(shell, "pt-28 sm:pt-32")}>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="h-px w-8 bg-lime" aria-hidden="true" />
              <span className="text-[11px] tracking-[0.26em] text-ash uppercase">
                Interactive mode
              </span>
              <span className="rounded-full border border-violet/40 bg-violet/10 px-2.5 py-1 text-[9.5px] tracking-[0.14em] text-violet uppercase">
                Optional
              </span>
            </div>
            <h1 className="mt-5 text-[clamp(2.1rem,5.6vw,4rem)] leading-[0.95]">
              Step inside the{" "}
              <span className="text-gradient">portfolio.</span>
            </h1>
            <p className="mt-5 max-w-xl text-[14.5px] leading-relaxed text-ash">
              Ten optional experiences built on the same content as the main
              site. Nothing here is required to understand my work — the normal
              portfolio stays one click away.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <Link href="/" className={expButton}>
              <ArrowLeft className="size-3.5" strokeWidth={1.8} />
              Normal portfolio
            </Link>
            <button
              type="button"
              onClick={() => open("journey")}
              className={expButtonPrimary}
            >
              <Compass className="size-3.5" strokeWidth={2} />
              Guide me
            </button>
          </div>
        </div>

        <div ref={stageRef} id="experience-stage" className="mt-12 scroll-mt-28">
          {current ? (
              <motion.section
                key={current.id}
                aria-label={current.title}
                initial={reduced ? undefined : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="panel overflow-hidden rounded-[1.6rem]"
              >
                <div className="flex flex-col gap-4 border-b border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                  <div className="flex min-w-0 items-start gap-3">
                    <button
                      type="button"
                      onClick={close}
                      className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border border-white/12 text-ash transition-colors hover:border-lime/40 hover:text-bone"
                      aria-label="Back to all experiences"
                    >
                      <ArrowLeft className="size-3.5" strokeWidth={1.8} />
                    </button>
                    <div className="min-w-0">
                      <p className="font-mono text-[9.5px] tracking-[0.24em] text-lime uppercase">
                        Experience {current.index}
                      </p>
                      <h2
                        id="experience-title"
                        className="mt-1 truncate text-[1.15rem] leading-tight sm:text-[1.3rem]"
                      >
                        {current.title}
                      </h2>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      disabled={!previous}
                      onClick={() => previous && open(previous.id)}
                      aria-label={previous ? `Previous: ${previous.title}` : "Previous experience"}
                      className="grid size-8 place-items-center rounded-full border border-white/12 text-ash transition-colors hover:border-lime/40 hover:text-bone disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <ArrowLeft className="size-3.5" strokeWidth={1.8} />
                    </button>
                    <span className="font-mono text-[10px] text-ash/70">
                      {current.index} / 10
                    </span>
                    <button
                      type="button"
                      disabled={!next}
                      onClick={() => next && open(next.id)}
                      aria-label={next ? `Next: ${next.title}` : "Next experience"}
                      className="grid size-8 place-items-center rounded-full border border-white/12 text-ash transition-colors hover:border-lime/40 hover:text-bone disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <ArrowRight className="size-3.5" strokeWidth={1.8} />
                    </button>
                    <Link
                      href="/"
                      aria-label="Exit interactive mode"
                      className="ml-1 grid size-8 place-items-center rounded-full border border-white/12 text-ash transition-colors hover:border-lime/40 hover:text-bone sm:hidden"
                    >
                      <X className="size-3.5" strokeWidth={2} />
                    </Link>
                    <Link
                      href="/"
                      className="ml-1 hidden items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 text-[11px] text-ash transition-colors hover:border-lime/40 hover:text-bone sm:inline-flex"
                    >
                      Exit
                      <X className="size-3" strokeWidth={2} />
                    </Link>
                  </div>
                </div>

                <div className="p-4 sm:p-6">
                  <p className="mb-5 max-w-2xl text-[12.5px] leading-relaxed text-ash">
                    {current.description}
                  </p>

                  {current.id === "os" ? <DesktopOS onOpenExperience={open} /> : null}
                  {current.id === "world" ? <DigitalWorld /> : null}
                  {current.id === "dna" ? <DeveloperDNA /> : null}
                  {current.id === "future" ? <FutureScroll /> : null}
                  {current.id === "universe" ? <ProjectUniverse /> : null}
                  {current.id === "blueprint" ? <BehindTheBuild /> : null}
                  {current.id === "time" ? <TimeMachine /> : null}
                  {current.id === "museum" ? <Museum /> : null}
                  {current.id === "journey" ? <JourneyChooser /> : null}
                </div>
              </motion.section>
            ) : (
              <motion.div
                key="grid"
                initial={reduced ? undefined : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: EASE }}
              >
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-3">
                  <p className="text-[11px] tracking-[0.22em] text-ash uppercase">
                    Choose an experience
                  </p>
                  <p className="hidden font-mono text-[10px] text-ash/60 sm:block">
                    Esc closes · Ctrl + Shift + . opens the hidden room
                  </p>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {experiences.map((experience) => (
                    <ExperienceCard
                      key={experience.id}
                      experience={experience}
                      onOpen={open}
                    />
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-violet/30 bg-violet/10 text-violet">
                      <Sparkles className="size-4" strokeWidth={1.7} />
                    </span>
                    <div>
                      <p className="text-[13px] text-bone">There is one more room.</p>
                      <p className="mt-1 text-[12px] leading-relaxed text-ash">
                        It is not in the list. Try the keyboard shortcut, or the
                        door at the bottom of the page.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSecretOpen(true)}
                    className={expButton}
                  >
                    <DoorOpen className="size-3.5" strokeWidth={1.8} />
                    Open the hidden room
                  </button>
                </div>
              </motion.div>
            )}
        </div>

      </div>

      <SecretRoom open={secretOpen} onClose={() => setSecretOpen(false)} />
    </div>
  );
}

function ExperienceCard({
  experience,
  onOpen,
}: {
  experience: Experience;
  onOpen: (id: ExperienceId) => void;
}) {
  const Icon = iconMap[experience.icon];

  return (
    <button
      type="button"
      onClick={() => onOpen(experience.id)}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-left transition-all duration-300 hover:border-white/25 hover:bg-white/[0.04]",
        experience.accent === "violet" ? "hover:shadow-[0_20px_60px_-40px_rgba(167,139,250,0.7)]" : "hover:shadow-[0_20px_60px_-40px_rgba(197,255,69,0.5)]",
      )}
    >
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "grid size-9 place-items-center rounded-xl border",
            experience.accent === "lime"
              ? "border-lime/25 bg-lime/10 text-lime"
              : "border-violet/25 bg-violet/10 text-violet",
          )}
        >
          <Icon className="size-4" strokeWidth={1.7} />
        </span>
        <span className="font-mono text-[10px] text-ash/50">{experience.index}</span>
      </div>

      <h3 className="mt-4 text-[15px] leading-tight text-bone">
        {experience.title}
      </h3>
      <p className="mt-1 text-[10px] tracking-[0.12em] text-ash/70 uppercase">
        {experience.subtitle}
      </p>
      <p className="mt-3 flex-1 text-[12px] leading-relaxed text-ash">
        {experience.description}
      </p>

      <span className="mt-4 inline-flex items-center gap-1 text-[11.5px] text-bone/80 transition-colors group-hover:text-lime">
        Open
        <ArrowUpRight
          className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={1.9}
        />
      </span>
    </button>
  );
}
