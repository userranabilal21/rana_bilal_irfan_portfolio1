"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, History, RotateCcw, Target } from "lucide-react";
import { useState } from "react";
import { futureGoals } from "@/data/experiences";
import { milestones, stateLabel, type Milestone } from "@/data/experience";
import { ExpEmpty, ExpPill, expButtonPrimary } from "@/components/experiences/primitives";
import { EASE } from "@/lib/constants";
import { cn } from "@/lib/utils";

type Mode = "past" | "present" | "future";

const modes: { id: Mode; label: string; detail: string }[] = [
  { id: "past", label: "Past", detail: "Completed learning and shipped work." },
  { id: "present", label: "Present", detail: "Ongoing study, projects and current focus." },
  { id: "future", label: "Future", detail: "Plans only — none of this is finished." },
];

const modeIndex = (mode: Mode) => modes.findIndex((item) => item.id === mode);

export function TimeMachine() {
  const reduced = useReducedMotion();
  const [mode, setMode] = useState<Mode>("present");
  const index = modeIndex(mode);

  const completed = milestones.filter((milestone) => milestone.state === "completed");
  const ongoing = milestones.filter((milestone) => milestone.state === "ongoing");
  const goals = milestones.filter((milestone) => milestone.state === "upcoming");

  const current = modes[index];

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1.5">
          {modes.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              aria-pressed={mode === item.id}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] transition-colors",
                mode === item.id
                  ? "border-lime/50 bg-lime/15 text-lime"
                  : "border-white/12 text-ash hover:border-white/25 hover:text-bone",
              )}
            >
              <span className="font-mono text-[8.5px]">{String(itemIndex + 1).padStart(2, "0")}</span>
              {item.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setMode("present")}
          disabled={mode === "present"}
          className="inline-flex items-center gap-1.5 self-start rounded-full border border-white/12 px-3 py-1.5 text-[10.5px] text-ash transition-colors hover:border-lime/40 hover:text-bone disabled:cursor-not-allowed disabled:opacity-40 sm:self-auto"
        >
          <RotateCcw className="size-3" strokeWidth={1.9} />
          Reset timeline
        </button>
      </div>

      <div className="mt-5">
        <div className="relative">
          <div aria-hidden="true" className="absolute top-1/2 right-2 left-2 h-px -translate-y-1/2 bg-white/12" />
          <motion.div
            aria-hidden="true"
            className="absolute top-1/2 left-2 h-px -translate-y-1/2 bg-lime"
            animate={{ width: `${(index / (modes.length - 1)) * 100}%` }}
            transition={{ duration: reduced ? 0 : 0.35, ease: EASE }}
          />
          <div className="relative flex items-center justify-between">
            {modes.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id)}
                aria-label={`Jump to the ${item.label.toLowerCase()}`}
                className={cn(
                  "relative z-10 grid size-5 place-items-center rounded-full border-2 bg-ink transition-colors",
                  itemIndex <= index ? "border-lime" : "border-white/20",
                )}
              >
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    itemIndex <= index ? "bg-lime" : "bg-white/20",
                  )}
                />
              </button>
            ))}
          </div>
        </div>

        <label htmlFor="time-machine-range" className="sr-only">
          Timeline position
        </label>
        <input
          id="time-machine-range"
          type="range"
          min={0}
          max={modes.length - 1}
          step={1}
          value={index}
          onChange={(event) => setMode(modes[Number(event.target.value)]?.id ?? "present")}
          className="mt-3 h-1.5 w-full cursor-pointer accent-lime"
        />
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={mode}
          initial={reduced ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: EASE }}
          className="mt-5"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={cn(
                "grid size-8 place-items-center rounded-full border",
                mode === "future"
                  ? "border-violet/35 bg-violet/10 text-violet"
                  : "border-lime/35 bg-lime/10 text-lime",
              )}
            >
              {mode === "future" ? (
                <Target className="size-4" strokeWidth={1.9} />
              ) : (
                <History className="size-4" strokeWidth={1.9} />
              )}
            </span>
            <div>
              <h3 className="text-[1.05rem] leading-tight text-bone">{current.label}</h3>
              <p className="text-[11.5px] text-ash">{current.detail}</p>
            </div>
          </div>

          {mode === "future" ? (
            <div className="mt-4">
              <ExpPill tone="violet">Goal — not yet achieved</ExpPill>
              <p className="mt-2 text-[11.5px] leading-relaxed text-ash">
                These are stated goals. No date, title or achievement is claimed.
              </p>
            </div>
          ) : null}

          {mode === "past" ? (
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {completed.map((milestone) => (
                <MilestoneCard key={milestone.id} milestone={milestone} />
              ))}
            </div>
          ) : null}

          {mode === "present" ? (
            <div className="mt-4">
              <div className="grid gap-2 sm:grid-cols-2">
                {ongoing.map((milestone) => (
                  <MilestoneCard key={milestone.id} milestone={milestone} />
                ))}
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-ash/60">
                The twelve live projects remain published; their links are on the
                projects page.
              </p>
            </div>
          ) : null}

          {mode === "future" ? (
            <div className="mt-4">
              {goals.length === 0 ? (
                <ExpEmpty>No goals are recorded yet.</ExpEmpty>
              ) : (
                <div className="grid gap-2 sm:grid-cols-2">
                  {goals.map((milestone) => (
                    <MilestoneCard key={milestone.id} milestone={milestone} />
                  ))}
                </div>
              )}
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {futureGoals.map((goal) => (
                  <div
                    key={goal.id}
                    className="rounded-xl border border-dashed border-violet/25 bg-violet/[0.04] p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11.5px] text-bone">{goal.title}</p>
                      <span className="shrink-0 font-mono text-[8px] tracking-[0.14em] text-violet/80 uppercase">
                        {goal.area}
                      </span>
                    </div>
                    <p className="mt-1 text-[10.5px] leading-relaxed text-ash">{goal.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/8 pt-3">
            <span className="text-[10.5px] text-ash/60">
              {mode === "past"
                ? `${completed.length} completed milestones`
                : mode === "present"
                  ? `${ongoing.length} ongoing milestones`
                  : `${goals.length + futureGoals.length} stated goals`}
            </span>
            {mode !== "future" ? (
              <button
                type="button"
                onClick={() => setMode("future")}
                className={expButtonPrimary}
              >
                <Target className="size-3" strokeWidth={2} />
                See the goals
              </button>
            ) : null}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function MilestoneCard({ milestone }: { milestone: Milestone }) {
  const isGoal = milestone.state === "upcoming";
  return (
    <article
      className={cn(
        "rounded-xl border p-3",
        isGoal
          ? "border-dashed border-violet/25 bg-violet/[0.04]"
          : "border-white/10 bg-white/[0.02]",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {isGoal ? (
            <Target className="size-3 text-violet" strokeWidth={2} />
          ) : (
            <Check className="size-3 text-lime" strokeWidth={2.4} />
          )}
          <span className="font-mono text-[8.5px] tracking-[0.16em] text-ash/70 uppercase">
            {milestone.phase}
          </span>
        </div>
        <span
          className={cn(
            "shrink-0 rounded-full border px-1.5 py-0.5 text-[8px] uppercase",
            milestone.state === "upcoming"
              ? "border-violet/30 text-violet"
              : milestone.state === "ongoing"
                ? "border-lime/30 text-lime"
                : "border-white/12 text-ash",
          )}
        >
          {stateLabel[milestone.state]}
        </span>
      </div>
      <h4 className="mt-1.5 text-[12px] leading-snug text-bone">{milestone.title}</h4>
      <p className="mt-1 line-clamp-3 text-[10.5px] leading-relaxed text-ash">
        {milestone.description}
      </p>
    </article>
  );
}
