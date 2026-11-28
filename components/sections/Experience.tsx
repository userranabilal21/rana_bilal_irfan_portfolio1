"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useNearViewport } from "@/hooks/useNearViewport";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { milestones, stateLabel } from "@/data/experience";
import { shell, sectionPadding } from "@/lib/constants";
import { cn } from "@/lib/utils";

const kindStyles: Record<string, { label: string; className: string }> = {
  learning: { label: "Learning", className: "text-violet border-violet/30" },
  project: { label: "Project", className: "text-lime border-lime/30" },
  focus: { label: "Focus", className: "text-bone border-white/25" },
};

const stateStyles: Record<string, string> = {
  completed: "text-lime/80",
  ongoing: "text-violet",
  upcoming: "text-ash",
};

type ExperienceProps = {
  /** Homepage preview: three milestones in a grid plus a link to the full page. */
  preview?: boolean;
  /** `h1` when this section is the page's primary title (see /experience). */
  headingAs?: "h1" | "h2";
};

export function Experience({ preview = false, headingAs = "h2" }: ExperienceProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const near = useNearViewport(sectionRef, "700px");

  useEffect(() => {
    if (preview || !near) return;
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      line.style.transform = "scaleY(1)";
      return;
    }

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const context = gsap.context(() => {
      // The timeline spine fills as the section is read.
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section.querySelector("[data-timeline]") ?? section,
            start: "top 72%",
            end: "bottom 78%",
            scrub: 0.6,
          },
        },
      );

      // Cards rise with a little perspective depth, staggered down the list.
      gsap.utils.toArray<HTMLElement>("[data-milestone]", section).forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 52, opacity: 0, scale: 0.975, transformPerspective: 1200, rotateX: 5 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotateX: 0,
            duration: 0.95,
            delay: (index % 2) * 0.07,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 88%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-marker]", section).forEach((marker) => {
        gsap.fromTo(
          marker,
          { scale: 0.3, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: "back.out(2.4)",
            scrollTrigger: { trigger: marker, start: "top 88%", once: true },
          },
        );
      });
      }, section);

      const update = () => ScrollTrigger.update();
      window.addEventListener("portfolio:scroll", update);

      cleanup = () => {
        window.removeEventListener("portfolio:scroll", update);
        context.revert();
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [near, preview]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative scroll-mt-24 overflow-hidden border-y border-white/8 bg-ink-soft/30"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_45%_at_15%_10%,rgba(197,255,69,0.05),transparent_70%)]"
      />

      <div className={cn(shell, sectionPadding, "relative")}>
        <SectionHeading
          as={headingAs}
          index="04"
          eyebrow="Experience & education"
          title={
            <>
              A development path built{" "}
              <span className="text-gradient">one layer at a time.</span>
            </>
          }
          description="A learning timeline rather than an employment record — study, projects and current focus, marked completed, ongoing or upcoming."
          action={
            preview ? (
              <Link
                href="/experience"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[12.5px] text-bone transition-colors hover:border-lime/40 hover:bg-white/[0.04]"
              >
                View full journey
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.8}
                />
              </Link>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-lime/25 bg-lime/[0.06] px-3.5 py-2 text-[11px] text-lime">
                <span className="relative size-1.5 rounded-full bg-lime status-dot" />
                {milestones.length} milestones
              </span>
            )
          }
        />

        {preview ? (
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {milestones.slice(0, 3).map((milestone) => {
              const kind = kindStyles[milestone.kind];
              return (
                <li key={milestone.id}>
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-white/10 bg-ink/60 p-5 transition-colors duration-500 hover:border-white/20 hover:bg-ink/80 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-lime uppercase">
                        {milestone.phase}
                      </span>
                      <span
                        className={cn(
                          "rounded-full border px-2 py-0.5 text-[9px] tracking-[0.16em] uppercase",
                          kind.className,
                        )}
                      >
                        {kind.label}
                      </span>
                      <span
                        className={cn(
                          "ml-auto text-[9px] tracking-[0.14em] uppercase",
                          stateStyles[milestone.state],
                        )}
                      >
                        {stateLabel[milestone.state]}
                      </span>
                    </div>
                    <h3 className="mt-3 text-[1.15rem] leading-tight tracking-[-0.02em]">
                      {milestone.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-4 text-[12.5px] leading-relaxed text-ash">
                      {milestone.description}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {milestone.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10.5px] text-bone/65"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              );
            })}
          </ul>
        ) : (
          <ol data-timeline className="relative mt-16">
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-[7px] w-px bg-white/10 lg:left-1/2 lg:-translate-x-1/2"
            >
              <div
                ref={lineRef}
                className="h-full w-full origin-top bg-gradient-to-b from-lime via-lime/60 to-violet/50"
                style={{ transform: "scaleY(0)" }}
              />
            </div>

            {milestones.map((milestone, index) => {
              const isEven = index % 2 === 0;
              const kind = kindStyles[milestone.kind];

              return (
                <li
                  key={milestone.id}
                  className="relative pb-10 pl-10 last:pb-0 lg:grid lg:grid-cols-2 lg:gap-16 lg:pb-14 lg:pl-0"
                >
                  <span
                    data-marker
                    className="absolute top-6 left-0 z-10 grid size-[15px] place-items-center rounded-full border border-lime/60 bg-ink lg:left-1/2 lg:-translate-x-1/2"
                    aria-hidden="true"
                  >
                    <span className="size-1.5 rounded-full bg-lime" />
                  </span>

                  <div
                    data-milestone
                    className={cn(
                      "lg:col-span-1",
                      isEven
                        ? "lg:col-start-1 lg:pr-4 lg:text-right"
                        : "lg:col-start-2 lg:pl-4",
                    )}
                  >
                    <article className="group relative overflow-hidden rounded-[1.4rem] border border-white/10 bg-ink/60 p-5 transition-colors duration-500 hover:border-white/20 hover:bg-ink/80 sm:p-6">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />
                      <div
                        className={cn(
                          "flex flex-wrap items-center gap-3",
                          isEven && "lg:justify-end",
                        )}
                      >
                        <span className="font-mono text-[10px] tracking-[0.2em] text-lime uppercase">
                          {milestone.phase}
                        </span>
                        <span
                          className={cn(
                            "rounded-full border px-2 py-0.5 text-[9px] tracking-[0.16em] uppercase",
                            kind.className,
                          )}
                        >
                          {kind.label}
                        </span>
                        <span
                          className={cn(
                            "text-[9px] tracking-[0.14em] uppercase",
                            stateStyles[milestone.state],
                          )}
                        >
                          {stateLabel[milestone.state]}
                        </span>
                      </div>

                      <h3 className="mt-3 text-[1.35rem] leading-tight tracking-[-0.02em]">
                        {milestone.title}
                      </h3>
                      <p className="mt-2.5 text-[13px] leading-relaxed text-ash">
                        {milestone.description}
                      </p>

                      <ul
                        className={cn(
                          "mt-4 flex flex-wrap gap-1.5",
                          isEven && "lg:justify-end",
                        )}
                      >
                        {milestone.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10.5px] text-bone/65"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}
