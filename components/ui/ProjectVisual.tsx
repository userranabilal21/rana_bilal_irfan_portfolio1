import Image from "next/image";
import { ProjectFallbackPreview } from "@/components/ui/ProjectFallbackPreview";
import type { Project } from "@/data/projects";

type ProjectVisualProps = {
  project: Project;
  priority?: boolean;
  sizes: string;
};

/**
 * Picks the most honest visual available for a project: a real screenshot from
 * /public/projects when one exists, a code-built A4 preview for the print tool,
 * and a clearly-labelled experimental panel for the reserved upcoming slot.
 */
export function ProjectVisual({ project, priority = false, sizes }: ProjectVisualProps) {
  const cover = project.images[0];

  if (cover) {
    return (
      <Image
        src={cover}
        alt={`${project.name} — ${project.category} preview`}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
      />
    );
  }

  if (project.status === "upcoming") return <ExperimentalPreview />;

  return <ProjectFallbackPreview name={project.name} />;
}

function ExperimentalPreview() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden bg-[radial-gradient(120%_100%_at_50%_0%,rgba(167,139,250,0.16),transparent_65%)]"
    >
      <div className="grid-backdrop absolute inset-0 opacity-50" />

      <div className="absolute inset-0 grid place-items-center">
        <div className="relative size-[58%] max-w-[17rem]">
          <span className="absolute inset-0 rounded-full border border-white/10" />
          <span className="absolute inset-[14%] rounded-full border border-lime/20" />
          <span className="absolute inset-[30%] rounded-full border border-violet/25" />
          <span className="absolute inset-0 animate-[spin_28s_linear_infinite] rounded-full border-t border-lime/50" />
          <span className="absolute inset-[14%] animate-[spin_18s_linear_infinite_reverse] rounded-full border-b border-violet/40" />
          <span className="absolute top-[14%] left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-lime shadow-[0_0_18px_4px_rgba(197,255,69,0.35)]" />
          <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bone/80 shadow-[0_0_28px_8px_rgba(197,255,69,0.28)]" />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
        <div>
          <p className="text-[9px] tracking-[0.24em] text-ash uppercase">Slot 05</p>
          <p className="mt-1 font-display text-lg leading-none text-bone/80">
            Next experiments
          </p>
        </div>
        <span className="rounded-full border border-dashed border-white/20 px-2.5 py-1 text-[9px] tracking-[0.16em] text-bone/60 uppercase">
          Upcoming
        </span>
      </div>
    </div>
  );
}
