"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowDown, Check, Target } from "lucide-react";
import { useRef } from "react";
import { journeyChapters } from "@/data/experiences";
import { EASE } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function FutureScroll() {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 65%", "end 70%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 30,
    restDelta: 0.001,
  });

  const jumpTo = (id: string) => {
    document.getElementById(`chapter-${id}`)?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <div className="relative">
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {journeyChapters.map((chapter) => (
          <button
            key={chapter.id}
            type="button"
            onClick={() => jumpTo(chapter.id)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 text-[10.5px] text-ash transition-colors hover:border-lime/40 hover:text-bone"
          >
            <span className="font-mono text-[9px] text-lime/80">{chapter.index}</span>
            {chapter.title}
          </button>
        ))}
      </div>

      <div ref={containerRef} className="relative pl-6 sm:pl-10">
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-[7px] w-px bg-white/10 sm:left-[15px]"
        />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: reduced ? 1 : progress }}
          className="absolute top-0 bottom-0 left-[7px] w-px origin-top bg-gradient-to-b from-lime via-lime/60 to-violet sm:left-[15px]"
        />

        <div className="space-y-14 sm:space-y-20">
          {journeyChapters.map((chapter) => (
            <motion.section
              key={chapter.id}
              id={`chapter-${chapter.id}`}
              initial={reduced ? undefined : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="relative scroll-mt-32"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-1.5 -left-6 size-3 rounded-full border-2 border-ink sm:-left-10",
                  chapter.accent === "lime" ? "bg-lime" : "bg-violet",
                )}
              />

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-[10px] tracking-[0.24em] text-ash/70 uppercase">
                  {chapter.eyebrow}
                </span>
                <span
                  className={cn(
                    "rounded-full border px-2.5 py-0.5 text-[9.5px] tracking-[0.08em] uppercase",
                    chapter.state === "Goal"
                      ? "border-violet/40 bg-violet/10 text-violet"
                      : chapter.state === "Present"
                        ? "border-lime/40 bg-lime/10 text-lime"
                        : "border-white/15 text-ash",
                  )}
                >
                  {chapter.state === "Goal" ? "Goal — not yet achieved" : chapter.state}
                </span>
              </div>

              <div className="mt-3 grid gap-6 lg:grid-cols-[0.42fr_1fr] lg:gap-8">
                <div>
                  <span
                    aria-hidden="true"
                    className="block font-display text-[3.4rem] leading-none font-semibold tracking-[-0.06em] text-outline sm:text-[4.6rem]"
                  >
                    {chapter.index}
                  </span>
                  <h3 className="mt-1 text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.02]">
                    {chapter.title}
                  </h3>
                </div>

                <div>
                  {chapter.body.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 24)}
                      className="mt-0 mb-3 text-[13.5px] leading-relaxed text-ash last:mb-0"
                    >
                      {paragraph}
                    </p>
                  ))}

                  <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
                    {chapter.facts.map((fact) => (
                      <li
                        key={fact}
                        className="flex items-start gap-2 rounded-lg border border-white/8 bg-white/[0.02] px-2.5 py-2 text-[11.5px] leading-snug text-bone/80"
                      >
                        {chapter.state === "Goal" ? (
                          <Target className="mt-0.5 size-3 shrink-0 text-violet" strokeWidth={2} />
                        ) : (
                          <Check className="mt-0.5 size-3 shrink-0 text-lime" strokeWidth={2.4} />
                        )}
                        {fact}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.section>
          ))}
        </div>
      </div>

      <p className="mt-10 flex items-center gap-2 border-t border-white/8 pt-4 text-[11px] text-ash/60">
        <ArrowDown className="size-3 text-lime" strokeWidth={2} />
        Normal scrolling always works — chapter buttons are a shortcut, not a
        requirement.
      </p>
    </div>
  );
}
