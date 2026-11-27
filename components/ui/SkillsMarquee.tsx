"use client";

import { Sparkles } from "lucide-react";
import { skillIconMap } from "@/components/ui/SkillCard";
import { skills } from "@/data/skills";

/**
 * Two independent glass marquees.
 *
 * Each track holds four copies of its row and translates by exactly half its
 * width, so the loop point is invisible. The second row runs the same keyframes
 * in reverse, which gives the opposing direction without a second animation.
 */
type Row = {
  id: string;
  direction: "left" | "right";
  duration: string;
  items: string[];
};

const rows: Row[] = [
  {
    id: "interface",
    direction: "left",
    duration: "40s",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    id: "systems",
    direction: "right",
    duration: "52s",
    items: [
      "Node.js",
      "Express.js",
      "Java",
      "MongoDB",
      "PostgreSQL",
      "Three.js",
      "React Three Fiber",
      "GSAP",
      "Figma",
      "Git",
      "GitHub",
    ],
  },
];

/** Marquee labels are display names, so map them back to the skills data. */
const aliases: Record<string, string> = {
  React: "React.js",
};

function skillMeta(name: string) {
  const target = aliases[name] ?? name;
  return (
    skills.find((skill) => skill.name === target) ??
    skills.find((skill) => skill.name === name)
  );
}

const COPIES = [0, 1, 2, 3];

export function SkillsMarquee() {
  return (
    <div className="mt-10 space-y-3">
      {rows.map((row) => (
        <div
          key={row.id}
          className="marquee-box group relative overflow-hidden rounded-[1.35rem] border border-white/10 bg-white/[0.03] py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_140%_at_50%_0%,rgba(197,255,69,0.09),transparent_72%)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 left-1/4 h-24 w-56 rounded-full bg-lime/10 blur-3xl"
          />

          <div
            aria-hidden="true"
            className={`marquee-row ${row.direction === "right" ? "marquee-row-reverse" : ""}`}
            style={{ animationDuration: row.duration }}
          >
            {COPIES.map((copy) => (
              <ul key={copy} className="flex items-center">
                {row.items.map((name) => {
                  const skill = skillMeta(name);
                  const Icon = skill ? skillIconMap[skill.icon] : Sparkles;
                  const color = skill?.color ?? "#C5FF45";

                  return (
                    <li
                      key={`${copy}-${name}`}
                      className="flex shrink-0 items-center gap-2.5 px-4 sm:px-5"
                    >
                      <span
                        className="grid size-7 shrink-0 place-items-center rounded-lg border transition-transform duration-300 group-hover:scale-105"
                        style={{
                          borderColor: `${color}33`,
                          backgroundColor: `${color}12`,
                          color,
                        }}
                      >
                        <Icon className="size-3.5" strokeWidth={1.8} />
                      </span>
                      <span className="text-[12px] whitespace-nowrap text-bone/75">
                        {name}
                      </span>
                      <span
                        className="ml-2 size-1 shrink-0 rounded-full bg-white/15"
                        aria-hidden="true"
                      />
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>

          <p className="sr-only">{row.items.join(", ")}</p>
        </div>
      ))}
    </div>
  );
}
