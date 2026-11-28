"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download, Mail, Sparkles } from "lucide-react";
import { useRef } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { DeferredScene } from "@/components/ui/DeferredScene";
import { SceneFallback } from "@/components/ui/SceneFallback";
import { Marquee } from "@/components/ui/Marquee";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { personal } from "@/data/personal";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";
import { shell } from "@/lib/constants";
import { cn } from "@/lib/utils";

const HeroScene = dynamic(() => import("@/components/canvas/HeroScene"), {
  ssr: false,
  loading: () => <SceneFallback label="Loading sculpture" />,
});

const chips = [
  { label: "TypeScript", className: "left-[-4%] top-[14%]", delay: "0s" },
  { label: "Three.js", className: "right-[2%] top-[8%]", delay: "1.2s" },
  { label: "Next.js", className: "left-[2%] bottom-[16%]", delay: "2.1s" },
  { label: "PostgreSQL", className: "right-[-3%] bottom-[24%]", delay: "0.6s" },
];

export function Hero() {
  const glowRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();

  const handleGlow = (event: React.PointerEvent<HTMLElement>) => {
    const el = glowRef.current;
    if (!el || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  const githubUrl = profile.links.github.url;
  const linkedinUrl = profile.links.linkedin.url;

  // The name is plain text: it is the largest thing on the first screen and the
  // LCP candidate, so it paints in its final position immediately. Only the
  // decorative chrome around it animates.

  const marqueeItems = skills
    .filter((skill) =>
      ["frontend", "database", "creative"].includes(skill.category),
    )
    .map((skill) => skill.name);

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pt-32 pb-0 sm:pt-36 lg:pt-40"
      onPointerMove={handleGlow}
    >
      <div className="grid-backdrop absolute inset-x-0 top-0 -z-10 h-[46rem]" aria-hidden="true" />
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden lg:block"
        style={{
          background:
            "radial-gradient(520px circle at var(--mx, 50%) var(--my, 40%), rgba(197,255,69,0.065), transparent 68%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] -left-32 -z-10 size-[28rem] rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.12),transparent_65%)] blur-2xl"
      />

      <div
        className={cn(
          shell,
          "grid items-center gap-10 pb-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-6 lg:pb-24",
        )}
      >
        <div className="relative z-10">
          <div
            className="hero-rise flex flex-wrap items-center gap-3"
            style={{ animationDelay: "40ms" }}
          >
            <span className="h-px w-8 bg-lime" aria-hidden="true" />
            <span className="text-[11px] tracking-[0.22em] text-ash uppercase">
              {personal.hero.kicker}
            </span>
          </div>

          <div
            className="hero-rise mt-5 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 backdrop-blur-sm"
            style={{ animationDelay: "80ms" }}
          >
            <span
              className={cn(
                "relative size-1.5 rounded-full",
                personal.availability.available
                  ? "bg-lime shadow-[0_0_10px_2px_rgba(197,255,69,0.45)] status-dot"
                  : "bg-ash",
              )}
              aria-hidden="true"
            />
            <span className="text-[10.5px] tracking-[0.16em] text-bone/85 uppercase">
              {personal.availability.label}
            </span>
            <span className="hidden text-ash/40 sm:inline" aria-hidden="true">
              /
            </span>
            <span className="hidden font-mono text-[10px] tracking-[0.12em] text-ash sm:inline">
              Junior Full Stack Developer
            </span>
          </div>

          <h1 className="mt-7">
            <span className="sr-only">
              {personal.hero.name} — {personal.role.trim()}. {personal.hero.headline.lead}{" "}
              {personal.hero.headline.accent}
            </span>
            <span
              aria-hidden="true"
              className="block overflow-hidden pb-[0.08em]"
            >
              <span
                data-hero-name
                className="block text-[clamp(2.2rem,6.4vw,4.2rem)] leading-[0.94] font-medium tracking-[-0.04em] text-bone uppercase text-balance"
              >
                {personal.hero.name}
              </span>
            </span>
          </h1>

          <ul
            className="hero-rise mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-2"
            style={{ animationDelay: "200ms" }}
          >
            {personal.hero.titles.map((title, index) => (
              <li key={title} className="flex items-center gap-2.5">
                {index > 0 ? (
                  <span
                    aria-hidden="true"
                    className="size-1 rounded-full bg-lime/60"
                  />
                ) : null}
                <span className="text-[10.5px] tracking-[0.2em] text-ash uppercase sm:text-[11.5px]">
                  {title}
                </span>
              </li>
            ))}
          </ul>

          {/* The headline and the supporting line are the LCP block: they paint
              at full opacity with no entrance delay, so nothing is hidden while
              React hydrates. */}
          <p className="mt-6 max-w-xl text-[clamp(1.3rem,2.9vw,2rem)] leading-[1.18] tracking-[-0.025em] text-bone/90">
            {personal.hero.headline.lead}{" "}
            <span className="text-gradient">{personal.hero.headline.accent}</span>
          </p>

          <p className="mt-5 max-w-lg text-[14.5px] leading-relaxed text-ash sm:text-[15px]">
            {personal.hero.supporting}
          </p>

          <div
            className="hero-rise mt-8 flex flex-wrap items-center gap-2.5"
            style={{ animationDelay: "340ms" }}
          >
            <MagneticButton>
              <a
                href={personal.hero.primaryCta.href}
                onClick={(event) => {
                  event.preventDefault();
                  // The showcase pins from its own top edge.
                  scrollTo(personal.hero.primaryCta.href, {
                    offset:
                      personal.hero.primaryCta.href === "#projects" ? 0 : -88,
                  });
                }}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-lime px-6 text-[14px] font-medium text-ink shadow-[0_18px_50px_-20px_rgba(197,255,69,0.6)] transition-colors hover:bg-[#d4ff70]"
              >
                {personal.hero.primaryCta.label}
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                />
              </a>
            </MagneticButton>

            <MagneticButton strength={10}>
              <Link
                href={personal.hero.secondaryCta.href}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-6 text-[14px] text-bone transition-colors hover:border-lime/40 hover:bg-white/[0.04]"
              >
                <Mail className="size-4" strokeWidth={1.7} />
                {personal.hero.secondaryCta.label}
              </Link>
            </MagneticButton>

            <MagneticButton strength={10}>
              <Link
                href="/experiences"
                className="group inline-flex h-12 items-center gap-2 rounded-full border border-violet/40 bg-violet/10 px-5 text-[13.5px] text-bone transition-colors hover:border-violet/70 hover:bg-violet/15"
              >
                <Sparkles className="size-4 text-violet" strokeWidth={1.8} />
                Enter Interactive Mode
                <ArrowUpRight
                  className="size-3.5 text-violet transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </Link>
            </MagneticButton>

            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-[13.5px] text-bone transition-colors hover:border-lime/40 hover:bg-white/[0.04]"
              >
                <GithubIcon className="size-4" />
                GitHub
              </a>
            ) : null}

            {linkedinUrl ? (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-[13.5px] text-bone transition-colors hover:border-lime/40 hover:bg-white/[0.04]"
              >
                <LinkedinIcon className="size-4" />
                LinkedIn
              </a>
            ) : null}

            {personal.resumePath ? (
              <a
                href={personal.resumePath}
                download
                className="inline-flex h-12 items-center gap-2 rounded-full px-4 text-[13px] text-ash transition-colors hover:text-bone"
              >
                <Download className="size-4" strokeWidth={1.7} />
                Resume
              </a>
            ) : null}
          </div>

          <div
            className="hero-rise mt-9 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "430ms" }}
          >
            <SocialLinks />
            {personal.location ? (
              <>
                <span
                  className="hidden h-8 w-px bg-white/10 sm:block"
                  aria-hidden="true"
                />
                <p className="text-[12px] text-ash/80">{personal.location}</p>
              </>
            ) : null}
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[-12%] rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(197,255,69,0.10),transparent_58%)]"
          />
          <div className="relative h-[22rem] w-full sm:h-[30rem] lg:h-[36rem]">
            {/* Hero text paints first; the WebGL scene mounts when the main
                thread is idle, so it never delays the headline. */}
            <DeferredScene
              mode="idle"
              className="size-full"
              fallback={<SceneFallback label="Assembling scene" />}
            >
              <HeroScene />
            </DeferredScene>
          </div>

          {chips.map((chip) => (
            <span
              key={chip.label}
              style={{ animationDelay: chip.delay }}
              className={cn(
                "float-chip pointer-events-none absolute hidden items-center gap-1.5 rounded-full border border-white/12 bg-ink/60 px-3 py-1.5 text-[10.5px] tracking-[0.02em] text-bone/80 backdrop-blur-md lg:inline-flex",
                chip.className,
              )}
            >
              <Sparkles className="size-2.5 text-lime" strokeWidth={2} />
              {chip.label}
            </span>
          ))}
        </div>
      </div>

      <div className={cn(shell, "relative")}>
        <div className="flex items-center justify-between border-t border-white/10 py-4">
          <button
            type="button"
            onClick={() => scrollTo("#about", { offset: -88 })}
            className="group inline-flex items-center gap-2 text-[11px] tracking-[0.2em] text-ash uppercase transition-colors hover:text-bone"
          >
            Scroll to explore
            <span className="grid size-7 place-items-center rounded-full border border-white/15 transition-colors group-hover:border-lime/50">
              <ArrowDown className="size-3.5 animate-bounce [animation-duration:2.4s]" strokeWidth={1.8} />
            </span>
          </button>
          <span className="hidden font-mono text-[10px] tracking-[0.24em] text-ash/70 uppercase sm:block">
            Full-stack × Creative × AI
          </span>
        </div>
      </div>

      <Marquee items={marqueeItems} className="border-b-0" />
    </section>
  );
}
