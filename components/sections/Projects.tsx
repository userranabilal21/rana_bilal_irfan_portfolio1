"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useNearViewport } from "@/hooks/useNearViewport";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { ProjectSlide } from "@/components/ui/ProjectSlide";
import { projects, type Project } from "@/data/projects";
import { shell } from "@/lib/constants";
import { cn } from "@/lib/utils";

/**
 * Pinned, scroll-driven project showcase.
 *
 * Desktop: the stage is pinned for the length of the sequence and each slide
 * takes over the viewport as the timeline scrubs. The pin is released after the
 * final slide, so scrolling never traps the visitor.
 *
 * Tablet / mobile / reduced motion: no pin and no scrub — the same markup falls
 * back to a vertical stack of full-height slides, so touch scrolling stays
 * natural and every project remains reachable.
 */
export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const near = useNearViewport(rootRef, "800px");
  const [desktop, setDesktop] = useState(false);

  const close = useCallback(() => setSelected(null), []);

  // Keep the pinned mode in sync with the breakpoint instead of deciding once
  // at mount, so resizing the window (or rotating a tablet) still ends up in
  // the right layout.
  useEffect(() => {
    const query = window.matchMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
    );
    const sync = () => setDesktop(query.matches);
    sync();
    query.addEventListener("change", sync);
    // Emulated viewports (and some embedded browsers) resize the window without
    // firing the media-query change event, so listen for both.
    window.addEventListener("resize", sync);
    return () => {
      query.removeEventListener("change", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  useEffect(() => {
    // The pin only exists on desktop without reduced motion. Everywhere else
    // the slides are a plain vertical stack, so the scroll library is never
    // downloaded on phones at all.
    if (!near || !desktop) return;
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    void (async () => {
      let libs: [typeof import("gsap").default, typeof import("gsap/ScrollTrigger").ScrollTrigger];
      try {
        const [gsapModule, triggerModule] = await Promise.all([
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
        libs = [gsapModule.default, triggerModule.ScrollTrigger];
      } catch {
        // Without the scroll library the pinned layout cannot work. Drop the
        // attribute so the slides fall back to the stacked, fully visible
        // layout rather than staying hidden behind their initial styles.
        stage.removeAttribute("data-pin-ready");
        stage.setAttribute("data-pin-failed", "");
        return;
      }
      if (cancelled) return;

      const [gsap, ScrollTrigger] = libs;
      gsap.registerPlugin(ScrollTrigger);

    const slides = gsap.utils.toArray<HTMLElement>("[data-project-slide]", stage);
    const items = slides.map((slide) =>
      gsap.utils.toArray<HTMLElement>("[data-slide-item]", slide),
    );
    const visuals = slides.map((slide) =>
      slide.querySelector<HTMLElement>("[data-slide-visual]"),
    );
    const frames = slides.map((slide) =>
      slide.querySelector<HTMLElement>("[data-slide-frame]"),
    );

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const count = slides.length;
      setPinned(true);
      if (count < 2) return;

      // Match the panel's outer breathing space so the pinned stage keeps its
      // margins instead of snapping to the viewport edge.
      const edge =
        Number.parseFloat(window.getComputedStyle(root).paddingTop) || 0;

      // Resting state: the first slide is already composed, the rest wait below.
      gsap.set(slides.slice(1), { yPercent: 100, opacity: 0 });
      slides.forEach((_, index) => {
        gsap.set(items[index], { y: 44, opacity: 0 });
        if (visuals[index]) gsap.set(visuals[index], { scale: 1.12, yPercent: 6 });
        if (frames[index]) {
          gsap.set(frames[index], {
            clipPath: "inset(12% 9% 12% 9% round 26px)",
          });
        }
      });
      gsap.set(items[0], { y: 0, opacity: 1 });
      if (visuals[0]) gsap.set(visuals[0], { scale: 1, yPercent: 0 });
      if (frames[0]) {
        gsap.set(frames[0], { clipPath: "inset(0% 0% 0% 0% round 26px)" });
      }

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: () => `top ${edge}px`,
          end: () => `+=${window.innerHeight * (count - 1) * 1.08}`,
          pin: stage,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.9,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const next = Math.min(
              count - 1,
              Math.round(self.progress * (count - 1)),
            );
            setActive(next);
          },
        },
      });

      for (let index = 1; index < count; index++) {
        const at = index - 1;
        const previous = index - 1;

        // Outgoing slide lifts and recedes; incoming slide rides up over it.
        // Explicit start values: an undefined start state was what left the
        // first slide at opacity 0 before the first scrub tick.
        timeline.fromTo(
          slides[previous],
          { yPercent: 0, opacity: 1, scale: 1 },
          { yPercent: -20, opacity: 0, scale: 0.965, duration: 1 },
          at,
        );
        timeline.fromTo(
          slides[index],
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1 },
          at,
        );

        // Staggered text entrance.
        timeline.fromTo(
          items[index],
          { y: 44, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.055,
            ease: "power2.out",
          },
          at + 0.28,
        );

        // Image reveal plus parallax depth on both slides.
        if (visuals[index]) {
          timeline.fromTo(
            visuals[index],
            { scale: 1.12, yPercent: 6 },
            { scale: 1, yPercent: 0, duration: 1 },
            at,
          );
        }
        if (frames[index]) {
          timeline.fromTo(
            frames[index],
            { clipPath: "inset(12% 9% 12% 9% round 26px)" },
            { clipPath: "inset(0% 0% 0% 0% round 26px)", duration: 1 },
            at,
          );
        }
        if (visuals[previous]) {
          timeline.fromTo(
            visuals[previous],
            { yPercent: 0 },
            { yPercent: -10, duration: 1 },
            at,
          );
        }
      }

      // Only now let the CSS stack the slides: GSAP owns their inline styles
      // and the timeline is already at its resting frame.
      stage.setAttribute("data-pin-ready", "");
      ScrollTrigger.refresh();

      return () => setPinned(false);
    });

    const update = () => ScrollTrigger.update();
    window.addEventListener("portfolio:scroll", update);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const frame = requestAnimationFrame(refresh);
    const timer = window.setTimeout(refresh, 700);
    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(refresh).catch(() => {});
    }

      cleanup = () => {
        window.removeEventListener("portfolio:scroll", update);
        window.removeEventListener("load", refresh);
        cancelAnimationFrame(frame);
        window.clearTimeout(timer);
        mm.revert();
        stage.removeAttribute("data-pin-ready");
        stage.removeAttribute("data-pin-failed");
        setPinned(false);
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [desktop, near]);

  return (
    <section ref={rootRef} id="projects" className="relative scroll-mt-24">
      <div
        ref={stageRef}
        data-project-stage
        className="relative isolate w-full p-3 sm:p-4 lg:p-6 xl:p-7"
      >
        <div className="relative flex h-full w-full flex-col justify-center overflow-hidden rounded-[1.4rem] border border-white/10 bg-ink-soft/25 lg:rounded-[1.8rem]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_0%,rgba(197,255,69,0.07),transparent_70%)]" />
            <div className="grid-backdrop absolute inset-0 opacity-30" />
            <div className="absolute top-1/4 -left-40 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.10),transparent_65%)] blur-2xl" />
          </div>

          {/* Desktop chrome */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 hidden lg:block">
            <div
              className={cn(
                shell,
                "flex items-center justify-between pt-9 text-[10px] tracking-[0.26em] uppercase xl:pt-10",
              )}
            >
              <div className="flex items-center gap-3 text-ash">
                <span className="text-lime">03</span>
                <span className="h-px w-10 bg-white/20" aria-hidden="true" />
                <span>Selected work</span>
              </div>
              <div className="flex items-center gap-3 font-mono text-ash">
                <span className="text-bone">{String(active + 1).padStart(2, "0")}</span>
                <span className="h-px w-8 bg-white/20" aria-hidden="true" />
                <span>{String(projects.length).padStart(2, "0")}</span>
              </div>
            </div>
          </div>

          <div className={cn(shell, "relative flex w-full flex-col lg:h-full lg:justify-center")}>
            {/* Mobile / tablet chrome */}
            <div className="flex items-center justify-between pt-7 pb-3 text-[10px] tracking-[0.24em] uppercase lg:hidden">
              <div className="flex items-center gap-3 text-ash">
                <span className="text-lime">03</span>
                <span className="h-px w-8 bg-white/20" aria-hidden="true" />
                <span>Selected work</span>
              </div>
              <span className="font-mono text-ash">
                {String(projects.length).padStart(2, "0")} projects
              </span>
            </div>

            {projects.map((project, index) => (
              <ProjectSlide
                key={project.slug}
                project={project}
                index={index}
                total={projects.length}
                interactive={!pinned || active === index}
                onOpen={setSelected}
              />
            ))}
          </div>

          {/* Progress rail */}
          <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 hidden justify-center lg:flex">
            <div className="flex items-center gap-3 rounded-full border border-white/10 bg-ink/55 px-3.5 py-2 backdrop-blur-md">
              <span className="hidden text-[9.5px] tracking-[0.22em] text-ash/70 uppercase xl:block">
                Scroll
              </span>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {projects.map((project, index) => (
                  <span
                    key={project.slug}
                    className={cn(
                      "h-1 rounded-full transition-all duration-500",
                      index === active ? "w-7 bg-lime" : "w-2 bg-white/20",
                    )}
                  />
                ))}
              </div>
              <span className="font-mono text-[9.5px] text-ash/70">
                {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>

      <ProjectModal project={selected} onClose={close} />
    </section>
  );
}
