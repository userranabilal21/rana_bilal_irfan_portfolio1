"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { useEffect, useRef } from "react";
import { getProjectHref, statusLabel, type Project } from "@/data/projects";
import { EASE } from "@/lib/constants";

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  const extraImages = project?.images.slice(1) ?? [];

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-modal"
          className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.button
            type="button"
            aria-label="Close case study"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-ink/80 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative z-10 max-h-[92dvh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-t-[1.75rem] border border-white/12 bg-ink-soft shadow-[0_-20px_80px_-20px_rgba(0,0,0,0.9)] sm:rounded-[1.75rem]"
            initial={reduced ? { opacity: 0 } : { y: 40, opacity: 0, scale: 0.985 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { y: 30, opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="absolute top-4 right-4 z-20 inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-ink/70 text-bone backdrop-blur-md transition-colors hover:border-lime/50 hover:text-lime"
            >
              <X className="size-4" strokeWidth={1.8} />
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <ProjectVisual
                project={project}
                sizes="(min-width: 1024px) 900px, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-soft via-ink-soft/20 to-transparent" />
            </div>

            <div className="p-6 sm:p-9">
              <div className="flex flex-wrap items-center gap-2 text-[10px] tracking-[0.2em] uppercase">
                <span
                  className={
                    project.accent === "lime" ? "text-lime" : "text-violet"
                  }
                >
                  {project.category}
                </span>
                <span aria-hidden="true" className="text-ash">
                  /
                </span>
                <span
                  className={
                    project.status === "completed"
                      ? "text-bone/70"
                      : "text-[#fbbf24]"
                  }
                >
                  {statusLabel[project.status]}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 text-[clamp(1.9rem,4vw,2.8rem)] leading-none"
              >
                {project.name}
              </h3>
              <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-bone/70">
                {project.overview}
              </p>

              <div className="mt-8 grid gap-7 sm:grid-cols-2">
                <div>
                  <h4 className="text-[10px] tracking-[0.22em] text-ash uppercase">
                    The problem
                  </h4>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-bone/70">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <h4 className="text-[10px] tracking-[0.22em] text-ash uppercase">
                    The approach
                  </h4>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-bone/70">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="mt-8 grid gap-7 sm:grid-cols-2">
                <div>
                  <h4 className="text-[10px] tracking-[0.22em] text-ash uppercase">
                    Key features
                  </h4>
                  {project.features.length > 0 ? (
                    <ul className="mt-3 space-y-2.5">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex gap-2.5 text-[13px] leading-relaxed text-bone/70"
                        >
                          <span
                            className="mt-1.5 size-1 shrink-0 rounded-full bg-lime"
                            aria-hidden="true"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 rounded-xl border border-dashed border-white/15 p-3.5 text-[12px] leading-relaxed text-ash">
                      {project.pendingDetails ??
                        "The feature breakdown is still being documented."}
                    </p>
                  )}
                </div>

                <div>
                  <h4 className="text-[10px] tracking-[0.22em] text-ash uppercase">
                    Technologies
                  </h4>
                  {project.tech.length > 0 ? (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-bone/75"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-3 text-[12px] leading-relaxed text-ash/70">
                      Stack to be confirmed — not guessed.
                    </p>
                  )}

                  <h4 className="mt-6 text-[10px] tracking-[0.22em] text-ash uppercase">
                    Links
                  </h4>
                  <div className="mt-3 flex flex-col gap-2">
                    <Link
                      href={getProjectHref(project.slug)}
                      onClick={onClose}
                      className="inline-flex items-center gap-2 text-[13px] font-medium text-lime transition-colors hover:text-[#d4ff70]"
                    >
                      <ArrowUpRight className="size-4" strokeWidth={1.9} />
                      Open full case study page
                    </Link>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-2 text-[13px] text-bone transition-colors hover:text-lime"
                      >
                        <ArrowUpRight className="size-4" strokeWidth={1.7} />
                        Live demo
                      </a>
                    ) : (
                      <span className="text-[13px] text-ash/60">
                        Live demo — URL not provided yet
                      </span>
                    )}
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-2 text-[13px] text-bone transition-colors hover:text-lime"
                      >
                        <GithubIcon className="size-4" />
                        Source code
                      </a>
                    ) : (
                      <span className="text-[13px] text-ash/60">
                        Source code — URL not provided yet
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {project.challenges.length > 0 ? (
                <div className="mt-8 border-t border-white/10 pt-6">
                  <h4 className="text-[10px] tracking-[0.22em] text-ash uppercase">
                    Development challenges
                  </h4>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-3">
                    {project.challenges.map((challenge, index) => (
                      <li
                        key={challenge}
                        className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5 text-[12px] leading-relaxed text-bone/70"
                      >
                        <span className="mb-2 block font-mono text-[9.5px] tracking-[0.18em] text-lime">
                          0{index + 1}
                        </span>
                        {challenge}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {extraImages.length > 0 ? (
                <div className="mt-8 border-t border-white/10 pt-6">
                  <h4 className="text-[10px] tracking-[0.22em] text-ash uppercase">
                    More screens
                  </h4>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {extraImages.map((image) => (
                      <div
                        key={image}
                        className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10"
                      >
                        <Image
                          src={image}
                          alt={`${project.name} additional screen`}
                          fill
                          sizes="(min-width: 640px) 400px, 100vw"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              <p className="mt-8 border-t border-white/10 pt-4 text-[11px] leading-relaxed text-ash/60">
                {project.status === "upcoming"
                  ? "This slide is a reserved, experimental slot — nothing here is presented as a shipped project."
                  : project.images.length > 0
                  ? "Preview artwork is shown above. Add real screenshots to public/projects/ and list them in data/projects.ts."
                  : "No screenshot has been added for this project yet — the A4 layout preview is rendered in code."}
              </p>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
