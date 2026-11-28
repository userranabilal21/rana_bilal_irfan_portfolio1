"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  CreditCard,
  Laptop,
  Monitor,
  Notebook,
  RotateCcw,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import {
  worldObjectMap,
  worldObjects,
  type WorldObjectId,
} from "@/components/experiences/world-data";
import { SceneFallback } from "@/components/ui/SceneFallback";
import { expButton } from "@/components/experiences/primitives";
import { cn } from "@/lib/utils";

const Scene = dynamic(() => import("@/components/experiences/DigitalWorldScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-[#0e100d]">
      <SceneFallback label="Lighting the workspace" />
    </div>
  ),
});

const objectIcons: Record<WorldObjectId, LucideIcon> = {
  projects: Laptop,
  journey: BookOpen,
  skills: Monitor,
  about: Notebook,
  achievements: Trophy,
  contact: CreditCard,
};

export function DigitalWorld() {
  const small = useMediaQuery("(max-width: 767px)");
  const [view, setView] = useState<"3d" | "2d">("3d");
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [selected, setSelected] = useState<WorldObjectId | null>(null);
  const [hovered, setHovered] = useState<WorldObjectId | null>(null);
  const [resetToken, setResetToken] = useState(0);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const context =
        canvas.getContext("webgl2") ?? canvas.getContext("webgl");
      setWebgl(Boolean(context));
    } catch {
      setWebgl(false);
    }
  }, []);

  // Mobile defaults to the lightweight workspace. The 3D canvas is one tap away.
  // The check is `small` rather than `!wide` so the desktop is never forced to
  // 2D while the media query is still settling after hydration.
  useEffect(() => {
    if (small) setView("2d");
  }, [small]);

  const use3d = view === "3d" && webgl === true;
  const active = selected ? worldObjectMap.get(selected) : null;
  const hoveredMeta = hovered ? worldObjectMap.get(hovered) : null;

  const reset = useCallback(() => {
    setSelected(null);
    setResetToken((token) => token + 1);
  }, []);

  return (
    <div className="grid gap-4 lg:grid-cols-[1.55fr_0.85fr]">
      <div>
        <div className="relative h-[24rem] overflow-hidden rounded-2xl border border-white/12 bg-[#0e100d] sm:h-[30rem]">
          {webgl === null ? (
            <SceneFallback label="Checking 3D support" />
          ) : use3d ? (
            <Scene
              focus={selected}
              onSelect={setSelected}
              onHover={setHovered}
              resetToken={resetToken}
            />
          ) : (
            <FallbackWorkspace selected={selected} onSelect={setSelected} />
          )}

          <div className="pointer-events-none absolute top-3 left-3 z-10">
            <span className="rounded-full border border-white/15 bg-black/35 px-2.5 py-1 font-mono text-[9px] tracking-[0.2em] text-white/70 uppercase backdrop-blur-md">
              {use3d ? "3D workspace" : "2D workspace"}
            </span>
          </div>

          {hoveredMeta && use3d ? (
            <div className="pointer-events-none absolute top-3 left-1/2 z-10 -translate-x-1/2">
              <span className="rounded-full border border-lime/30 bg-black/50 px-3 py-1 text-[10.5px] text-lime backdrop-blur-md">
                {hoveredMeta.object} → {hoveredMeta.label}
              </span>
            </div>
          ) : null}

          <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
            <div className="flex overflow-hidden rounded-full border border-white/15 bg-black/35 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setView("3d")}
                disabled={webgl === false}
                aria-pressed={use3d}
                className={cn(
                  "px-2.5 py-1 text-[10px] transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                  use3d ? "bg-lime text-ink" : "text-white/70 hover:text-white",
                )}
              >
                3D
              </button>
              <button
                type="button"
                onClick={() => setView("2d")}
                aria-pressed={!use3d}
                className={cn(
                  "px-2.5 py-1 text-[10px] transition-colors",
                  !use3d ? "bg-lime text-ink" : "text-white/70 hover:text-white",
                )}
              >
                2D
              </button>
            </div>
            <button
              type="button"
              onClick={reset}
              aria-label="Reset the camera and selection"
              className="grid size-7 place-items-center rounded-full border border-white/15 bg-black/35 text-white/70 backdrop-blur-md transition-colors hover:border-lime/40 hover:text-lime"
            >
              <RotateCcw className="size-3" strokeWidth={1.9} />
            </button>
          </div>

          {active ? (
            <div className="absolute inset-x-3 bottom-3 z-10 flex flex-col gap-2 rounded-xl border border-white/15 bg-black/65 p-3 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="font-mono text-[8.5px] tracking-[0.2em] text-white/50 uppercase">
                  {active.object}
                </p>
                <p className="mt-0.5 text-[12.5px] text-white">{active.label}</p>
              </div>
              <Link
                href={active.href}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-lime px-3 py-1.5 text-[11px] font-medium text-ink"
              >
                {active.cta}
                <ArrowUpRight className="size-3" strokeWidth={2.2} />
              </Link>
            </div>
          ) : null}
        </div>

        <p className="mt-2 text-[10.5px] leading-relaxed text-ash/70">
          {use3d
            ? "Drag to orbit, scroll to zoom, or click an object. The camera returns with the reset button."
            : webgl === false
              ? "This browser could not start WebGL, so the workspace is shown in its 2D form. Every object still works."
              : "The lightweight 2D workspace. Switch to 3D when you want the full scene."}
        </p>
      </div>

      <aside className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
        {active ? (
          <div>
            <p className="font-mono text-[9px] tracking-[0.22em] text-ash/70 uppercase">
              {active.object}
            </p>
            <h3 className="mt-1 text-[1.05rem] text-bone">{active.label}</h3>
            <p className="mt-2 text-[12px] leading-relaxed text-ash">
              {active.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href={active.href} className={expButton}>
                {active.cta}
                <ArrowUpRight className="size-3.5" strokeWidth={2} />
              </Link>
              <button type="button" onClick={() => setSelected(null)} className={expButton}>
                Clear selection
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p className="font-mono text-[9px] tracking-[0.22em] text-ash/70 uppercase">
              Six objects
            </p>
            <p className="mt-2 text-[12px] leading-relaxed text-ash">
              Pick an object to see where it leads. This list does the same job as
              the 3D scene, with a keyboard.
            </p>
          </div>
        )}

        <div className="mt-4 grid gap-1.5">
          {worldObjects.map((object) => {
            const Icon = objectIcons[object.id];
            const isActive = selected === object.id;
            return (
              <button
                key={object.id}
                type="button"
                onClick={() => setSelected(object.id)}
                aria-pressed={isActive}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-colors",
                  isActive
                    ? "border-lime/40 bg-lime/10 text-bone"
                    : "border-white/10 text-ash hover:border-white/25 hover:text-bone",
                )}
              >
                <span
                  className={cn(
                    "grid size-7 shrink-0 place-items-center rounded-md border",
                    isActive
                      ? "border-lime/40 bg-lime/15 text-lime"
                      : "border-white/10 text-ash",
                  )}
                >
                  <Icon className="size-3.5" strokeWidth={1.8} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[11.5px]">{object.label}</span>
                  <span className="block truncate text-[9.5px] text-ash/60">
                    {object.object}
                  </span>
                </span>
                <ArrowUpRight className="size-3 shrink-0 text-ash/50" strokeWidth={1.8} />
              </button>
            );
          })}
        </div>
      </aside>
    </div>
  );
}

function FallbackWorkspace({
  selected,
  onSelect,
}: {
  selected: WorldObjectId | null;
  onSelect: (id: WorldObjectId) => void;
}) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[64%] bg-[radial-gradient(80%_100%_at_50%_0%,rgba(197,255,69,0.10),transparent_70%),linear-gradient(180deg,#171a12,#12150f)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[36%] bg-[linear-gradient(180deg,#1d2118,#101208)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[36%] h-px bg-white/15"
      />

      <div className="relative flex h-full flex-col justify-center gap-3 p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[9px] tracking-[0.22em] text-white/50 uppercase">
            The desk, in two dimensions
          </p>
          <p className="hidden text-[9.5px] text-white/40 sm:block">
            Tap an object
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {worldObjects.map((object) => {
            const Icon = objectIcons[object.id];
            const isActive = selected === object.id;
            return (
              <button
                key={object.id}
                type="button"
                onClick={() => onSelect(object.id)}
                aria-pressed={isActive}
                className={cn(
                  "flex flex-col items-start gap-1.5 rounded-xl border p-2.5 text-left transition-all duration-200",
                  isActive
                    ? "border-lime/50 bg-lime/15"
                    : "border-white/12 bg-white/[0.04] hover:border-white/30 hover:bg-white/[0.08]",
                )}
              >
                <span
                  className={cn(
                    "grid size-8 place-items-center rounded-lg border",
                    isActive
                      ? "border-lime/40 bg-lime/20 text-lime"
                      : "border-white/12 bg-white/[0.06] text-white/70",
                  )}
                >
                  <Icon className="size-4" strokeWidth={1.7} />
                </span>
                <span className="text-[11px] leading-tight text-white">
                  {object.label}
                </span>
                <span className="text-[9px] text-white/45">{object.object}</span>
              </button>
            );
          })}
        </div>

        <p className="text-[10px] text-white/40">
          No WebGL required. Switch to 3D above when it is available.
        </p>
      </div>
    </div>
  );
}
