"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import { MapPin, Sparkles } from "lucide-react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { personal } from "@/data/personal";
import { cn } from "@/lib/utils";

/**
 * Animated profile presentation. The card is a real 3D surface: it tilts on
 * the pointer and its layers sit at different depths, so the monogram and
 * rings move at their own pace. Inert for touch and reduced-motion visitors.
 */
export function ProfileCard({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 120, damping: 18, mass: 0.5 });
  const rotateY = useSpring(0, { stiffness: 120, damping: 18, mass: 0.5 });

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(relY * -9);
    rotateY.set(relX * 11);
  };

  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div className={cn("[perspective:1200px]", className)}>
      <motion.div
        onPointerMove={onPointerMove}
        onPointerLeave={reset}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative overflow-hidden rounded-[1.4rem] border border-white/10 bg-[linear-gradient(135deg,rgba(197,255,69,0.09),rgba(255,255,255,0.02)_46%,rgba(167,139,250,0.09))] p-6"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(245,245,240,0.16)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(70%_70%_at_50%_0%,black,transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-16 size-56 rounded-full bg-[radial-gradient(circle,rgba(197,255,69,0.16),transparent_65%)] blur-2xl"
        />

        <div
          aria-hidden="true"
          style={{ transform: "translate(-50%, -50%) translateZ(-60px)" }}
          className="pointer-events-none absolute top-1/2 left-1/2 size-64 rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          style={{ transform: "translate(-50%, -50%) translateZ(-90px)" }}
          className="pointer-events-none absolute top-1/2 left-1/2 size-80 rounded-full border border-lime/15"
        />

        <div className="relative flex items-start justify-between gap-4">
          <span className="font-mono text-[10px] tracking-[0.22em] text-ash uppercase">
            Profile
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-lime/25 bg-ink/50 px-2.5 py-1 text-[9.5px] tracking-[0.14em] text-lime uppercase backdrop-blur-sm">
            <span className="relative size-1.5 rounded-full bg-lime status-dot" />
            {personal.availability.available ? "Available" : "Booked"}
          </span>
        </div>

        <div className="relative mt-7 flex items-center gap-4 [transform:translateZ(34px)]">
          <span className="grid size-16 shrink-0 place-items-center rounded-2xl border border-white/15 bg-gradient-to-br from-lime to-lime/35 font-display text-xl font-semibold text-ink shadow-[0_20px_50px_-24px_rgba(197,255,69,0.7)]">
            {personal.initials}
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-[1.45rem] leading-tight tracking-[-0.02em]">
              {personal.name}
            </p>
            <p className="mt-1 text-[11.5px] leading-snug text-ash">
              {personal.role}
            </p>
          </div>
        </div>

        <div className="relative mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-[11.5px] text-bone/70">
          {personal.location ? (
            <span className="flex items-center gap-1.5">
              <MapPin className="size-3.5 text-ash" strokeWidth={1.6} />
              {personal.location}
            </span>
          ) : null}
          <span className="flex items-center gap-1.5">
            <Sparkles className="size-3.5 text-lime" strokeWidth={1.6} />
            Full-stack × Creative × AI
          </span>
        </div>
      </motion.div>
    </div>
  );
}
