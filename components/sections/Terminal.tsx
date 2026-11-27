"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CornerDownLeft, Terminal as TerminalIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import { projects, statusLabel } from "@/data/projects";
import { skillCategories, skills } from "@/data/skills";
import { milestones } from "@/data/experience";
import { resume } from "@/data/resume";
import { socials } from "@/data/social";
import { shell, sectionPadding } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "framer-motion";

type Kind = "input" | "output" | "muted" | "accent" | "error";
type Line = { id: number; kind: Kind; text: string };

const COMMANDS = [
  "help",
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "contact",
  "resume",
  "github",
  "clear",
] as const;

let lineId = 0;
const nextId = () => {
  lineId += 1;
  return lineId;
};

const banner = (): Line[] => [
  { id: nextId(), kind: "accent", text: `${profile.fullName} — interactive terminal` },
  { id: nextId(), kind: "muted", text: 'Type "help" and press Enter. Use ↑ / ↓ for command history.' },
];

/** Builds output lines from the real portfolio data — no invented content. */
function resolve(command: string): Line[] {
  const push = (kind: Kind, text: string): Line => ({ id: nextId(), kind, text });

  switch (command) {
    case "help":
      return [
        push("output", "Available commands:"),
        push("muted", "  about       who I am and what I am building"),
        push("muted", "  skills      the full technology stack"),
        push("muted", "  projects    projects and their case studies"),
        push("muted", "  experience  the learning timeline"),
        push("muted", "  education   learning path and focus"),
        push("muted", "  contact     email, phone, socials and the contact form"),
        push("muted", "  resume      the resume page and its PDF"),
        push("muted", "  github      GitHub profile"),
        push("muted", "  clear       clear the terminal"),
      ];

    case "about":
      return [
        push("accent", profile.fullName),
        push("output", profile.professionalTitle),
        push("output", profile.shortIntro),
        push(
          "muted",
          `Availability: ${profile.availability.label} · Location: ${profile.location ?? "not published"}`,
        ),
        ...resume.education.map((entry) =>
          push("muted", `  ${entry.qualification} — ${entry.period}`),
        ),
      ];

    case "skills": {
      const lines = [push("output", `${skills.length} technologies in use:`)];
      for (const category of skillCategories) {
        if (category.id === "all") continue;
        const names = skills
          .filter((skill) => skill.category === category.id)
          .map((skill) => skill.name);
        if (names.length === 0) continue;
        lines.push(push("muted", `  ${category.label}: ${names.join(", ")}`));
      }
      lines.push(push("muted", "  Full page: /skills"));
      return lines;
    }

    case "projects":
      return [
        push("output", `Projects (${projects.length}):`),
        ...projects.map((project) =>
          push(
            "muted",
            `  ${project.name} — ${statusLabel[project.status]} · /projects/${project.slug}`,
          ),
        ),
      ];

    case "experience":
      return [
        push("output", "Learning timeline:"),
        ...milestones.map((milestone) =>
          push("muted", `  ${milestone.phase} · ${milestone.title} — ${milestone.tags.join(", ")}`),
        ),
      ];

    case "education":
      return [
        push("output", "Education & training:"),
        ...resume.education.map((entry) =>
          push(
            "muted",
            `  ${entry.qualification} — ${entry.institution} · ${entry.period}${entry.detail ? ` · ${entry.detail}` : ""}`,
          ),
        ),
        ...resume.training.map((entry) =>
          push(
            "muted",
            `  ${entry.programme} — ${entry.provider} · ${entry.status} (${entry.certificate})`,
          ),
        ),
        push("muted", "  Full timeline: /experience · Resume: /resume"),
      ];

    case "resume":
      return [
        push("output", `Resume: /resume — ${resume.resumeFileName}`),
        push("muted", "  Generated from the same data as this site, one A4 page, ATS-friendly."),
        push("muted", `  Direct download: ${resume.resumePath}`),
      ];

    case "contact":
      return [
        push("output", `Email: ${profile.email ?? "not published"}`),
        push("muted", "  Contact form: /contact"),
        ...socials
          .filter((social) => social.icon !== "mail")
          .map((social) => push("muted", `  ${social.label}: ${social.href}`)),
      ];

    case "github":
      return [
        push("output", `GitHub: ${profile.links.github.url}`),
        push("muted", "  Repository showcase: /achievements"),
      ];

    // Easter eggs: deliberately absent from `help`, harmless and read-only.
    case "whoami":
      return [
        push("accent", profile.fullName),
        push("muted", profile.professionalTitle),
        push("muted", "  Student developer · Karachi, Pakistan"),
      ];

    case "sudo":
      return [
        push("error", "sudo: permission denied. This terminal only reads portfolio data."),
        push("muted", 'Try "projects" — that one is allowed.'),
      ];

    case "coffee":
      return [
        push("muted", "Brewing... just kidding. This terminal runs on TypeScript and curiosity."),
      ];

    case "matrix":
      return [
        push("accent", "Wake up, recruiter..."),
        push("muted", 'The portfolio has you. Type "resume" to see the real world.'),
      ];

    default:
      return [
        push("error", `command not found: ${command}`),
        push("muted", 'Type "help" for the available commands.'),
      ];
  }
}

export function Terminal() {
  const reduced = useReducedMotion();
  const [lines, setLines] = useState<Line[]>(banner);
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const historyIndex = useRef(-1);
  const timers = useRef<number[]>([]);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const clearTimers = useCallback(() => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    body.scrollTop = body.scrollHeight;
  }, [lines]);

  const submit = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed || busy) return;

    const command = trimmed.toLowerCase();
    setHistory((previous) => [...previous, trimmed].slice(-40));
    historyIndex.current = -1;
    setValue("");
    clearTimers();

    setLines((previous) => [
      ...previous,
      { id: nextId(), kind: "input", text: trimmed },
    ]);

    if (command === "clear") {
      setLines(banner());
      return;
    }

    const output = resolve(command);

    if (reduced) {
      setLines((previous) => [...previous, ...output]);
      return;
    }

    setBusy(true);
    output.forEach((line, index) => {
      const timer = window.setTimeout(() => {
        setLines((previous) => [...previous, line]);
        if (index === output.length - 1) setBusy(false);
      }, 55 * (index + 1));
      timers.current.push(timer);
    });
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (history.length === 0) return;
      historyIndex.current =
        historyIndex.current < 0
          ? history.length - 1
          : Math.max(0, historyIndex.current - 1);
      setValue(history[historyIndex.current] ?? "");
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex.current < 0) return;
      historyIndex.current =
        historyIndex.current >= history.length - 1
          ? -1
          : historyIndex.current + 1;
      setValue(historyIndex.current < 0 ? "" : (history[historyIndex.current] ?? ""));
    }
  };

  return (
    <section
      id="terminal"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/8 bg-ink-soft/30"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_15%_0%,rgba(197,255,69,0.06),transparent_70%)]"
      />

      <div className={cn(shell, sectionPadding, "relative")}>
        <SectionHeading
          index="12"
          eyebrow="Interactive terminal"
          title={
            <>
              Ask the portfolio{" "}
              <span className="text-gradient">a direct question.</span>
            </>
          }
          description="A small terminal wired to the same data files as the rest of the site. Every answer comes from profile, skills, projects and the learning timeline — nothing is hard-coded in the interface."
          action={
            <div className="flex items-center gap-2 rounded-full border border-lime/25 bg-lime/[0.06] px-3.5 py-2 text-[11px] text-lime">
              <TerminalIcon className="size-3.5" strokeWidth={1.8} />
              {COMMANDS.length} commands
            </div>
          }
        />

        <div className="mt-12 overflow-hidden rounded-[1.4rem] border border-line bg-ink-soft shadow-[0_40px_120px_-60px_rgba(0,0,0,0.55)]">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-white/[0.03] px-4 py-2.5 sm:px-5">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-[#ff5f57]/80" aria-hidden="true" />
              <span className="size-2.5 rounded-full bg-[#febc2e]/80" aria-hidden="true" />
              <span className="size-2.5 rounded-full bg-[#28c840]/80" aria-hidden="true" />
              <span className="ml-2 font-mono text-[10.5px] text-ash">
                guest@portfolio: ~
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                clearTimers();
                setBusy(false);
                setLines(banner());
              }}
              className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] tracking-[0.12em] text-ash uppercase transition-colors hover:border-lime/40 hover:text-lime"
            >
              Reset
            </button>
          </div>

          <div
            ref={bodyRef}
            className="h-[19rem] overflow-y-auto px-4 py-4 font-mono text-[11.5px] leading-relaxed sm:h-[21rem] sm:px-6 sm:text-[12.5px]"
            aria-live="polite"
            aria-label="Terminal output"
          >
            {lines.map((line) => (
              <p
                key={line.id}
                className={cn(
                  "break-words whitespace-pre-wrap",
                  line.kind === "input" && "text-bone",
                  line.kind === "output" && "text-bone/80",
                  line.kind === "muted" && "text-ash",
                  line.kind === "accent" && "text-lime",
                  line.kind === "error" && "text-[#ff9b9b]",
                )}
              >
                {line.kind === "input" ? (
                  <>
                    <span className="text-lime">➜</span>{" "}
                    <span className="text-violet">~</span> {line.text}
                  </>
                ) : (
                  line.text
                )}
              </p>
            ))}
            {busy ? (
              <p className="text-ash">
                <span className="terminal-caret">▍</span>
              </p>
            ) : null}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              submit(value);
            }}
            className="flex items-center gap-2 border-t border-white/10 bg-white/[0.02] px-4 py-3 sm:px-6"
          >
            <label htmlFor="terminal-input" className="sr-only">
              Terminal command
            </label>
            <span aria-hidden="true" className="font-mono text-[12px] text-lime">
              ➜
            </span>
            <span aria-hidden="true" className="font-mono text-[12px] text-violet">
              ~
            </span>
            <input
              ref={inputRef}
              id="terminal-input"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              placeholder='try "help"'
              className="min-w-0 flex-1 bg-transparent font-mono text-[12px] text-bone placeholder:text-ash/50 focus:outline-none"
            />
            <button
              type="submit"
              disabled={busy || value.trim() === ""}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 font-mono text-[10.5px] text-ash transition-colors hover:border-lime/40 hover:text-lime disabled:opacity-40"
              aria-label="Run command"
            >
              Run
              <CornerDownLeft className="size-3" strokeWidth={1.8} />
            </button>
          </form>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {COMMANDS.filter((command) => command !== "clear").map((command) => (
            <button
              key={command}
              type="button"
              onClick={() => {
                submit(command);
                inputRef.current?.focus();
              }}
              className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[10.5px] text-ash transition-colors hover:border-lime/40 hover:text-lime"
            >
              {command}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
