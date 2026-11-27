"use client";

import { motion } from "framer-motion";
import {
  Atom,
  Blocks,
  Boxes,
  Brain,
  Braces,
  Coffee,
  Cpu,
  Database,
  FileCode2,
  Film,
  GitBranch,
  Hexagon,
  Leaf,
  Network,
  PenTool,
  Send,
  Server,
  Shapes,
  Smartphone,
  Sparkles,
  Terminal,
  Triangle,
  Wallet,
  Wind,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";
import { categoryLabel, type Skill, type SkillIcon } from "@/data/skills";
import type { ComponentType, SVGProps } from "react";

type IconComponent = LucideIcon | ComponentType<SVGProps<SVGSVGElement>>;

export const skillIconMap: Record<SkillIcon, IconComponent> = {
  fileCode: FileCode2,
  blocks: Blocks,
  braces: Braces,
  atom: Atom,
  triangle: Triangle,
  wind: Wind,
  hexagon: Hexagon,
  server: Server,
  coffee: Coffee,
  network: Network,
  leaf: Leaf,
  database: Database,
  shapes: Shapes,
  boxes: Boxes,
  film: Film,
  sparkles: Sparkles,
  pen: PenTool,
  gitBranch: GitBranch,
  github: GithubIcon,
  terminal: Terminal,
  send: Send,
  brain: Brain,
  cpu: Cpu,
  smartphone: Smartphone,
  workflow: Workflow,
  wallet: Wallet,
};

type SkillCardProps = {
  skill: Skill;
  accent: string;
  index: number;
};

export function SkillCard({ skill, accent, index }: SkillCardProps) {
  const Icon = skillIconMap[skill.icon] ?? Sparkles;

  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.025, 0.3) }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.045]"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-8 size-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
        style={{ backgroundColor: skill.color }}
      />

      <div className="flex items-start gap-3">
        <span
          className="grid size-10 shrink-0 place-items-center rounded-xl border transition-transform duration-300 group-hover:scale-105"
          style={{
            borderColor: `${skill.color}33`,
            backgroundColor: `${skill.color}12`,
            color: skill.color,
          }}
        >
          <Icon className="size-[18px]" strokeWidth={1.7} />
        </span>
        <div className="min-w-0 pt-0.5">
          <p className="truncate text-sm font-medium text-bone">{skill.name}</p>
          <p className="mt-1 text-[9.5px] tracking-[0.16em] text-ash/60 uppercase">
            {categoryLabel[skill.category]}
          </p>
        </div>
      </div>

      <p className="mt-3 text-[12px] leading-relaxed text-ash">{skill.note}</p>
    </motion.li>
  );
}

export function SkillCardSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-2xl border border-white/5 bg-white/[0.02]",
        className,
      )}
    />
  );
}
