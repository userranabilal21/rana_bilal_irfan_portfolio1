import Link from "next/link";
import {
  ArrowUpRight,
  Compass,
  Layers,
  Puzzle,
  Sparkles,
  Target,
  type LucideIcon,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { AboutPortrait } from "@/components/ui/AboutPortrait";
import { ProfileCard } from "@/components/ui/ProfileCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personal } from "@/data/personal";
import { shell, sectionPadding } from "@/lib/constants";
import { cn } from "@/lib/utils";

const pillarIcons: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  layers: Layers,
  puzzle: Puzzle,
  compass: Compass,
};

type AboutProps = {
  preview?: boolean;
  /** `h1` when this section is the page's primary title (see /about). */
  headingAs?: "h1" | "h2";
};

export function About({ preview = false, headingAs = "h2" }: AboutProps) {
  return (
    <section
      id="about"
      className={cn(shell, sectionPadding, "relative scroll-mt-24")}
    >
      <SectionHeading
        as={headingAs}
        index="01"
        eyebrow={personal.about.eyebrow}
        title={
          <>
            {personal.about.statement.before}{" "}
            <span className="text-gradient">
              {personal.about.statement.accent}
            </span>{" "}
            {personal.about.statement.after}
          </>
        }
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.06fr] lg:gap-16">
        <div>
          <ScrollReveal className="space-y-5" delay={0.05}>
            {(preview
              ? personal.about.biography.slice(0, 2)
              : personal.about.biography
            ).map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="text-[14.5px] leading-[1.75] text-bone/70"
              >
                {paragraph}
              </p>
            ))}
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="mt-8">
            <blockquote className="relative border-l border-lime/50 pl-5">
              <p className="text-[15px] leading-relaxed text-bone/85 italic">
                {personal.about.philosophy}
              </p>
            </blockquote>
          </ScrollReveal>

          <ScrollReveal delay={0.12} className="mt-9">
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {personal.about.facts.map((fact) => (
                <div key={fact.label} className="border-t border-white/10 pt-3">
                  <dt className="text-[10px] tracking-[0.2em] text-ash uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-[12.5px] leading-relaxed text-bone/75">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </ScrollReveal>

          {preview ? (
            <ScrollReveal delay={0.14} className="mt-9">
              <Link
                href="/about"
                className="group inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-5 text-[13px] text-bone transition-colors hover:border-lime/40 hover:bg-white/[0.04]"
              >
                Read the full story
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.8}
                />
              </Link>
            </ScrollReveal>
          ) : null}

          <ScrollReveal delay={0.15} className="mt-9">
            <p className="text-[10px] tracking-[0.24em] text-ash uppercase">
              Interests
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {personal.about.interests.map((interest) => (
                <li
                  key={interest}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11.5px] text-bone/70 transition-colors hover:border-lime/30 hover:text-bone"
                >
                  {interest}
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {personal.about.stats.length > 0 ? (
            <ScrollReveal delay={0.2} className="mt-10 grid grid-cols-2 gap-4">
              {personal.about.stats.map((stat) => (
                <div key={stat.label} className="panel rounded-2xl p-5">
                  <div className="font-display text-3xl leading-none">{stat.value}</div>
                  <div className="mt-2 text-[11px] tracking-[0.14em] text-ash uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </ScrollReveal>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <AboutPortrait className={preview ? undefined : "sm:col-span-2 lg:col-span-1"} />
          <ProfileCard
            className={preview ? "sm:col-span-2" : "sm:col-span-2 lg:col-span-1"}
          />

          {!preview ? (
            <>
          {personal.about.pillars.map((pillar, index) => {
            const Icon = pillarIcons[pillar.icon] ?? Sparkles;
            return (
              <ScrollReveal
                key={pillar.index}
                delay={index * 0.06}
                className="group relative overflow-hidden rounded-[1.4rem] border border-white/10 bg-white/[0.02] p-6 transition-colors duration-500 hover:border-lime/25 hover:bg-white/[0.04] sm:min-h-[13.5rem]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-12 size-40 rounded-full bg-[radial-gradient(circle,rgba(197,255,69,0.09),transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-ash">
                    {pillar.index}
                  </span>
                  <span className="grid size-9 place-items-center rounded-xl border border-white/10 bg-ink/60 text-ash transition-colors duration-300 group-hover:border-lime/30 group-hover:text-lime">
                    <Icon className="size-4" strokeWidth={1.6} />
                  </span>
                </div>
                <h3 className="mt-6 text-[1.15rem] leading-tight tracking-[-0.02em]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[12.5px] leading-relaxed text-ash">
                  {pillar.description}
                </p>
              </ScrollReveal>
            );
          })}

          <ScrollReveal
            delay={0.22}
            className="relative overflow-hidden rounded-[1.4rem] border border-white/10 bg-gradient-to-br from-lime/[0.07] via-white/[0.02] to-violet/[0.06] p-6 sm:col-span-2"
          >
            <div className="flex flex-wrap items-start justify-between gap-5">
              <div className="max-w-md">
                <p className="text-[10px] tracking-[0.24em] text-ash uppercase">
                  {personal.about.currently.label}
                </p>
                <p className="mt-2 font-display text-xl leading-tight tracking-[-0.02em]">
                  {personal.about.currently.title}
                </p>
                <p className="mt-2.5 text-[13px] leading-relaxed text-bone/70">
                  {personal.about.currently.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-lime/25 bg-ink/40 px-3 py-1.5 text-[10.5px] text-lime">
                <span className="relative size-1.5 rounded-full bg-lime status-dot" />
                {personal.availability.label}
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal
            delay={0.26}
            className="relative overflow-hidden rounded-[1.4rem] border border-white/10 bg-ink/50 p-6 sm:col-span-2"
          >
            <div className="flex items-start gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-violet/25 bg-violet/[0.08] text-violet">
                <Target className="size-[18px]" strokeWidth={1.6} />
              </span>
              <div>
                <p className="text-[10px] tracking-[0.24em] text-ash uppercase">
                  {personal.about.next.label}
                </p>
                <p className="mt-2 font-display text-xl leading-tight tracking-[-0.02em]">
                  {personal.about.next.title}
                </p>
                <p className="mt-2.5 max-w-xl text-[13px] leading-relaxed text-bone/70">
                  {personal.about.next.description}
                </p>
              </div>
            </div>
          </ScrollReveal>
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}
