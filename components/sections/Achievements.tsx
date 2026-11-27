"use client";

import dynamic from "next/dynamic";
import {
  Code2,
  Compass,
  Layers,
  Puzzle,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { Counter } from "@/components/ui/Counter";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { accomplishments, achievementStats } from "@/data/achievements";
import { shell, sectionPadding } from "@/lib/constants";
import { cn } from "@/lib/utils";

const ParticleBackground = dynamic(
  () => import("@/components/canvas/ParticleBackground"),
  { ssr: false, loading: () => null },
);

const icons: Record<string, LucideIcon> = {
  code: Code2,
  compass: Compass,
  puzzle: Puzzle,
  layers: Layers,
};

export function Achievements() {
  const sectionRef = useRef<HTMLElement>(null);
  const [showParticles, setShowParticles] = useState(false);

  // The particle canvas mounts only once the section is close to the viewport,
  // so the rest of the page is not paying for a WebGL context up front.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || showParticles) return;
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShowParticles(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [showParticles]);

  return (
    <section
      ref={sectionRef}
      id="achievements"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/8 bg-ink-soft/30"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_85%_0%,rgba(167,139,250,0.08),transparent_70%)]"
      />
      {showParticles ? (
        <ParticleBackground className="pointer-events-none absolute inset-0 opacity-45" />
      ) : null}

      <div className={cn(shell, sectionPadding, "relative")}>
        <SectionHeading
          index="08"
          eyebrow="Achievements"
          title={
            <>
              Milestones worth{" "}
              <span className="text-gradient">marking down.</span>
            </>
          }
          description="Completed work and the technical decisions behind it. Every number is counted from this site's own data, not estimated."
          action={
            <div className="flex items-center gap-2 rounded-full border border-lime/25 bg-lime/[0.06] px-3.5 py-2 text-[11px] text-lime">
              <Sparkles className="size-3.5" strokeWidth={1.8} />
              Verified in code
            </div>
          }
        />

        <div className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {achievementStats.map((stat, index) => (
            <ScrollReveal
              key={stat.label}
              delay={index * 0.05}
              className="panel group relative overflow-hidden rounded-2xl p-5"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-10 size-32 rounded-full bg-[radial-gradient(circle,rgba(197,255,69,0.10),transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <p className="font-display text-[2.5rem] leading-none tracking-[-0.04em] sm:text-[3rem]">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-[10px] tracking-[0.16em] text-ash uppercase">
                {stat.label}
              </p>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-ash/70">
                {stat.note}
              </p>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {accomplishments.map((item, index) => {
            const Icon = icons[item.icon] ?? Sparkles;
            return (
              <ScrollReveal
                key={item.id}
                delay={index * 0.05}
                className="group relative overflow-hidden rounded-[1.4rem] border border-white/10 bg-ink/50 p-6 transition-colors duration-500 hover:border-lime/25"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-bone transition-colors duration-500 group-hover:border-lime/35 group-hover:text-lime">
                    <Icon className="size-[18px]" strokeWidth={1.6} />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-ash/60">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-[1.15rem] leading-tight tracking-[-0.015em]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[12.5px] leading-relaxed text-ash">
                  {item.detail}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10.5px] text-bone/65"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
