"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Small, shared building blocks so the ten experiences share one visual language. */

export function ExpChip({
  active = false,
  children,
  onClick,
  className,
  title,
}: {
  active?: boolean;
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  title?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={onClick ? active : undefined}
      title={title}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] transition-colors duration-200",
        active
          ? "border-lime/50 bg-lime/15 text-lime"
          : "border-white/12 text-ash hover:border-white/25 hover:text-bone",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function ExpEmpty({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-xl border border-dashed border-white/12 bg-white/[0.015] px-4 py-3 text-[12px] leading-relaxed text-ash">
      {children}
    </p>
  );
}

export function ExpLabel({ children }: { children: ReactNode }) {
  return (
    <span className="font-mono text-[9.5px] tracking-[0.22em] text-ash/70 uppercase">
      {children}
    </span>
  );
}

export function ExpPill({
  children,
  tone = "line",
}: {
  children: ReactNode;
  tone?: "line" | "lime" | "violet";
}) {
  const tones = {
    line: "border-white/12 bg-white/[0.03] text-ash",
    lime: "border-lime/35 bg-lime/10 text-lime",
    violet: "border-violet/35 bg-violet/10 text-violet",
  } as const;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] tracking-[0.04em]",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}

/** Consistent primary/secondary action inside the experiences. */
export const expButton =
  "inline-flex items-center justify-center gap-2 rounded-full border border-white/14 px-4 py-2 text-[12px] text-bone transition-colors hover:border-lime/45 hover:bg-white/[0.05]";

export const expButtonPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-lime px-4 py-2 text-[12px] font-medium text-ink transition-colors hover:bg-[#d4ff70]";

export const expInput =
  "h-9 w-full rounded-full border border-white/12 bg-white/[0.03] px-3.5 text-[12.5px] text-bone placeholder:text-ash/55 focus:border-lime/40 focus:outline-none";
