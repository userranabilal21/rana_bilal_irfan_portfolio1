"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { MousePointer2, Move3d, Type } from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import type { ExperimentShape } from "@/components/canvas/FloatingGeometry";
import { DeferredScene } from "@/components/ui/DeferredScene";
import { SceneFallback } from "@/components/ui/SceneFallback";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { shell, sectionPadding } from "@/lib/constants";
import { cn } from "@/lib/utils";

const FloatingGeometry = dynamic(
  () => import("@/components/canvas/FloatingGeometry"),
  { ssr: false, loading: () => <SceneFallback label="Loading experiment" /> },
);

const shapes: { id: ExperimentShape; label: string }[] = [
  { id: "knot", label: "Knot" },
  { id: "icosahedron", label: "Icosa" },
  { id: "torus", label: "Torus" },
  { id: "octahedron", label: "Octa" },
];

const colors = [
  { value: "#c5ff45", label: "Lime" },
  { value: "#a78bfa", label: "Violet" },
  { value: "#f5f5f0", label: "Bone" },
  { value: "#7dd3fc", label: "Sky" },
];

function DotField() {
  const ref = useRef<HTMLDivElement>(null);

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className="relative h-40 overflow-hidden rounded-2xl border border-white/10"
      style={{
        backgroundImage:
          "radial-gradient(rgba(245,245,240,0.20) 1px, transparent 1px)",
        backgroundSize: "16px 16px",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(150px circle at var(--mx, 50%) var(--my, 50%), rgba(197,255,69,0.24), transparent 72%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-3">
        <span className="rounded-full border border-white/10 bg-ink/70 px-2.5 py-1 text-[9.5px] tracking-[0.14em] text-bone/70 uppercase backdrop-blur">
          Cursor field
        </span>
        <MousePointer2 className="size-3.5 text-lime/70" strokeWidth={1.7} />
      </div>
    </div>
  );
}

export function CreativeShowcase() {
  const [shape, setShape] = useState<ExperimentShape>("knot");
  const [color, setColor] = useState(colors[0].value);

  return (
    <section
      id="playground"
      className={cn(
        "relative scroll-mt-24 overflow-hidden border-y border-white/8 bg-ink-soft/30",
        sectionPadding,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_20%_20%,rgba(167,139,250,0.08),transparent_70%)]"
      />

      <div className={cn(shell, "relative")}>
        <SectionHeading
          index="06"
          eyebrow="Creative showcase"
          title={
            <>
              A playground for{" "}
              <span className="text-gradient">things that move.</span>
            </>
          }
          description="Experiments in rendering, motion and interaction. Drag the object, change its geometry, and watch material and colour shift."
          action={
            <div className="flex items-center gap-2 rounded-full border border-white/10 px-3.5 py-2 text-[11px] text-ash">
              <span className="relative size-1.5 rounded-full bg-lime status-dot" />
              Live WebGL
            </div>
          }
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-[0.82fr_1.18fr]">
          <ScrollReveal className="flex flex-col justify-between gap-8 rounded-[1.6rem] border border-white/10 bg-ink/50 p-6">
            <div>
              <div className="flex items-center gap-2 text-[10px] tracking-[0.22em] text-ash uppercase">
                <Move3d className="size-3.5 text-lime" strokeWidth={1.7} />
                Interactive object
              </div>
              <h3 className="mt-4 text-[1.5rem] leading-tight tracking-[-0.02em]">
                Shape, material, light.
              </h3>
              <p className="mt-2.5 text-[13px] leading-relaxed text-ash">
                A single mesh with a distortion material, a wireframe shell and a
                thin orbit line. Drag to rotate, then swap the geometry or the
                accent colour.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <p className="text-[10px] tracking-[0.22em] text-ash uppercase">
                  Geometry
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {shapes.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setShape(option.id)}
                      aria-pressed={shape === option.id}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-[11.5px] transition-colors duration-300",
                        shape === option.id
                          ? "border-lime bg-lime text-ink"
                          : "border-white/12 text-ash hover:border-white/30 hover:text-bone",
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[10px] tracking-[0.22em] text-ash uppercase">
                  Accent
                </p>
                <div className="mt-2.5 flex items-center gap-2.5">
                  {colors.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setColor(option.value)}
                      aria-label={`Use ${option.label}`}
                      aria-pressed={color === option.value}
                      className={cn(
                        "size-7 rounded-full border-2 transition-transform duration-200",
                        color === option.value
                          ? "scale-110 border-bone"
                          : "border-white/15 hover:scale-105",
                      )}
                      style={{ backgroundColor: option.value }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal
            delay={0.08}
            className="relative min-h-[22rem] overflow-hidden rounded-[1.6rem] border border-white/10 bg-[radial-gradient(100%_90%_at_50%_0%,rgba(197,255,69,0.05),transparent_60%)] lg:min-h-[30rem]"
          >
            <DeferredScene className="absolute inset-0" fallback={null}>
              <FloatingGeometry shape={shape} color={color} />
            </DeferredScene>
            <span className="pointer-events-none absolute bottom-4 left-5 text-[10px] tracking-[0.2em] text-ash/70 uppercase">
              Drag to orbit
            </span>
          </ScrollReveal>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <ScrollReveal
            delay={0.04}
            className="overflow-hidden rounded-[1.4rem] border border-white/10 bg-ink/50 p-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] tracking-[0.2em] text-ash uppercase">
                Dot field
              </span>
              <MousePointer2 className="size-3.5 text-violet" strokeWidth={1.7} />
            </div>
            <div className="mt-4">
              <DotField />
            </div>
          </ScrollReveal>

          <ScrollReveal
            delay={0.08}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[1.4rem] border border-white/10 bg-ink/50 p-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] tracking-[0.2em] text-ash uppercase">
                Kinetic type
              </span>
              <Type className="size-3.5 text-lime" strokeWidth={1.7} />
            </div>
            <div className="relative mt-4 overflow-hidden rounded-2xl border border-white/10 py-4">
              <div className="marquee-track flex w-max items-center gap-6 pr-6">
                {[0, 1, 2, 3].map((copy) => (
                  <span
                    key={copy}
                    className="font-display text-[1.6rem] leading-none tracking-[-0.03em] whitespace-nowrap text-outline"
                  >
                    MOTION&nbsp;·&nbsp;TYPE&nbsp;·&nbsp;MOTION&nbsp;·&nbsp;
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-4 text-[12px] leading-relaxed text-ash">
              Looping type driven by one CSS transform, paused on hover.
            </p>
          </ScrollReveal>

          <ScrollReveal
            delay={0.12}
            className="relative flex flex-col justify-between overflow-hidden rounded-[1.4rem] border border-white/10 bg-ink/50 p-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] tracking-[0.2em] text-ash uppercase">
                Shader study
              </span>
              <span className="text-[9px] tracking-[0.16em] text-ash/60 uppercase">
                Study
              </span>
            </div>
            <div className="relative mt-4 grid h-[6.5rem] place-items-center overflow-hidden rounded-2xl border border-white/10">
              <div
                aria-hidden="true"
                className="absolute size-32 rounded-full bg-[conic-gradient(from_140deg,#c5ff45,#a78bfa,#10110f,#c5ff45)] blur-[2px] opacity-80"
              />
              <div
                aria-hidden="true"
                className="absolute size-32 animate-[spin_14s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,transparent,rgba(16,17,15,0.9),transparent_60%)]"
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,17,15,0.1),rgba(16,17,15,0.75))]" />
              <span className="relative font-mono text-[10px] tracking-[0.24em] text-bone/80 uppercase">
                Gradient orb
              </span>
            </div>
            <p className="mt-4 text-[12px] leading-relaxed text-ash">
              Colour study without a texture — pure CSS gradients in motion.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
