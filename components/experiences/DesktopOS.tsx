"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Download,
  FileText,
  FolderOpen,
  GraduationCap,
  Landmark,
  Mail,
  MapPin,
  Maximize2,
  Minus,
  Phone,
  RotateCcw,
  Square,
  Trophy,
  User,
  X,
  type LucideIcon,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { accomplishments } from "@/data/achievements";
import type { ExperienceId } from "@/data/experiences";
import { milestones, stateLabel } from "@/data/experience";
import { personal } from "@/data/personal";
import { projects } from "@/data/projects";
import { resume } from "@/data/resume";
import { categoryLabel, skills } from "@/data/skills";
import { profile } from "@/data/profile";
import { clamp, cn } from "@/lib/utils";

type AppId =
  | "about"
  | "projects"
  | "skills"
  | "journey"
  | "achievements"
  | "resume"
  | "contact"
  | "museum";

type OsApp = {
  id: AppId;
  label: string;
  short: string;
  icon: LucideIcon;
  accent: "lime" | "violet";
};

type OsWindow = {
  id: AppId;
  x: number;
  y: number;
  width: number;
  height: number;
  z: number;
  minimized: boolean;
  maximized: boolean;
};

const apps: OsApp[] = [
  { id: "about", label: "About Me", short: "About", icon: User, accent: "lime" },
  { id: "projects", label: "My Projects", short: "Projects", icon: FolderOpen, accent: "violet" },
  { id: "skills", label: "Skills", short: "Skills", icon: Code2, accent: "lime" },
  { id: "journey", label: "Developer Journey", short: "Journey", icon: GraduationCap, accent: "violet" },
  { id: "achievements", label: "Achievements", short: "Awards", icon: Trophy, accent: "lime" },
  { id: "resume", label: "Resume", short: "Resume", icon: FileText, accent: "violet" },
  { id: "contact", label: "Contact", short: "Contact", icon: Mail, accent: "lime" },
  { id: "museum", label: "Digital Museum", short: "Museum", icon: Landmark, accent: "violet" },
];

const appMap = new Map(apps.map((app) => [app.id, app]));

const initialWindows: OsWindow[] = [
  { id: "about", x: 28, y: 22, width: 510, height: 356, z: 2, minimized: false, maximized: false },
];

export function DesktopOS({
  onOpenExperience,
}: {
  onOpenExperience: (id: ExperienceId) => void;
}) {
  const wide = useMediaQuery("(min-width: 1024px)");
  const desktopRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: AppId; dx: number; dy: number } | null>(null);

  const [windows, setWindows] = useState<OsWindow[]>(initialWindows);
  const zRef = useRef(3);
  const [mobileApp, setMobileApp] = useState<AppId | null>(null);
  const [clock, setClock] = useState("");

  useEffect(() => {
    const tick = () =>
      setClock(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      );
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  const focus = useCallback((id: AppId) => {
    zRef.current += 1;
    const nextZ = zRef.current;
    setWindows((list) =>
      list.map((win) =>
        win.id === id ? { ...win, z: nextZ, minimized: false } : win,
      ),
    );
  }, []);

  const openApp = useCallback(
    (id: AppId) => {
      if (!wide) {
        setMobileApp(id);
        return;
      }
      zRef.current += 1;
      const nextZ = zRef.current;
      setWindows((list) => {
        const existing = list.find((win) => win.id === id);
        if (existing) {
          return list.map((win) =>
            win.id === id ? { ...win, minimized: false, z: nextZ } : win,
          );
        }
        const base = {
          x: 28 + ((list.length * 46) % 150),
          y: 20 + ((list.length * 32) % 120),
          width: id === "projects" || id === "journey" ? 540 : 500,
          height: id === "projects" || id === "journey" ? 400 : 350,
          z: nextZ,
          minimized: false,
          maximized: false,
        };
        return [...list, { id, ...base }];
      });
    },
    [wide],
  );

  const closeApp = (id: AppId) =>
    setWindows((list) => list.filter((win) => win.id !== id));

  const minimize = (id: AppId) =>
    setWindows((list) =>
      list.map((win) => (win.id === id ? { ...win, minimized: true } : win)),
    );

  const toggleMaximize = (id: AppId) => {
    focus(id);
    setWindows((list) =>
      list.map((win) =>
        win.id === id ? { ...win, maximized: !win.maximized } : win,
      ),
    );
  };

  const startDrag = (event: React.PointerEvent<HTMLDivElement>, id: AppId) => {
    if (!wide) return;
    if (event.button !== 0) return;
    const win = windows.find((item) => item.id === id);
    const rect = desktopRef.current?.getBoundingClientRect();
    if (!win || !rect || win.maximized) return;
    drag.current = {
      id,
      dx: event.clientX - rect.left - win.x,
      dy: event.clientY - rect.top - win.y,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    focus(id);
  };

  const onDragMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const active = drag.current;
    if (!active) return;
    const rect = desktopRef.current?.getBoundingClientRect();
    if (!rect) return;
    setWindows((list) =>
      list.map((win) => {
        if (win.id !== active.id) return win;
        const width = Math.min(win.width, rect.width - 16);
        const height = Math.min(win.height, rect.height - 72);
        return {
          ...win,
          x: clamp(event.clientX - rect.left - active.dx, 4, Math.max(4, rect.width - width - 4)),
          y: clamp(event.clientY - rect.top - active.dy, 4, Math.max(4, rect.height - height - 56)),
        };
      }),
    );
  };

  const endDrag = () => {
    drag.current = null;
  };

  const resetLayout = () => {
    zRef.current += 1;
    setWindows([
      {
        id: "about",
        x: 28,
        y: 22,
        width: 500,
        height: 350,
        z: zRef.current,
        minimized: false,
        maximized: false,
      },
    ]);
  };

  return (
    <div className="space-y-3">
      <div
        ref={desktopRef}
        className="relative h-[30rem] overflow-hidden rounded-2xl border border-white/12 bg-ink select-none sm:h-[34rem]"
        onPointerMove={onDragMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {/* wallpaper */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(90%_80%_at_20%_10%,rgba(197,255,69,0.14),transparent_55%),radial-gradient(70%_70%_at_85%_15%,rgba(167,139,250,0.18),transparent_60%),linear-gradient(160deg,rgba(255,255,255,0.04),transparent_60%)]"
        />
        <div aria-hidden="true" className="grid-backdrop absolute inset-0 opacity-60" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/30 to-transparent"
        />

        <div className="absolute top-3 left-4 z-10 flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-lime" />
          <span className="font-mono text-[10px] tracking-[0.18em] text-bone/60 uppercase">
            bilalOS
          </span>
        </div>

        <div className="absolute top-2.5 right-3 z-10 flex items-center gap-2">
          <button
            type="button"
            onClick={resetLayout}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-ink/40 px-2.5 py-1 text-[10px] text-bone/70 backdrop-blur-md transition-colors hover:border-lime/40 hover:text-bone"
          >
            <RotateCcw className="size-3" strokeWidth={1.8} />
            Reset desktop
          </button>
        </div>

        {wide ? (
          <>
            {/* desktop icons */}
            <div className="absolute top-16 left-3 z-10 grid gap-2">
              {apps.slice(0, 4).map((app) => (
                <DesktopIcon key={app.id} app={app} onOpen={openApp} />
              ))}
            </div>
            <div className="absolute top-16 right-3 z-10 grid gap-2">
              {apps.slice(4).map((app) => (
                <DesktopIcon key={app.id} app={app} onOpen={openApp} />
              ))}
            </div>

            {windows.map((win) => {
              if (win.minimized) return null;
              const app = appMap.get(win.id);
              if (!app) return null;
              return (
                <div
                  key={win.id}
                  role="dialog"
                  aria-label={`${app.label} window`}
                  onPointerDown={() => focus(win.id)}
                  className={cn(
                    "absolute flex flex-col overflow-hidden rounded-xl border border-white/15 bg-ink-soft/95 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl",
                    win.maximized && "inset-x-2 top-2 bottom-12",
                  )}
                  style={
                    win.maximized
                      ? { zIndex: win.z }
                      : {
                          left: win.x,
                          top: win.y,
                          width: `min(${win.width}px, calc(100% - 8px))`,
                          height: `min(${win.height}px, calc(100% - 64px))`,
                          zIndex: win.z,
                        }
                  }
                >
                  <div
                    onPointerDown={(event) => startDrag(event, win.id)}
                    onDoubleClick={() => toggleMaximize(win.id)}
                    className="flex shrink-0 cursor-grab items-center justify-between gap-3 border-b border-white/10 bg-white/[0.04] px-3 py-2 active:cursor-grabbing"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className={cn(
                          "grid size-5 shrink-0 place-items-center rounded-md",
                          app.accent === "lime"
                            ? "bg-lime/15 text-lime"
                            : "bg-violet/15 text-violet",
                        )}
                      >
                        <app.icon className="size-3" strokeWidth={1.9} />
                      </span>
                      <span className="truncate text-[11.5px] text-bone">{app.label}</span>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <WindowButton label={`Minimize ${app.label}`} onClick={() => minimize(win.id)}>
                        <Minus className="size-3" strokeWidth={2} />
                      </WindowButton>
                      <WindowButton
                        label={win.maximized ? `Restore ${app.label}` : `Maximize ${app.label}`}
                        onClick={() => toggleMaximize(win.id)}
                      >
                        {win.maximized ? (
                          <Square className="size-2.5" strokeWidth={2} />
                        ) : (
                          <Maximize2 className="size-2.5" strokeWidth={2} />
                        )}
                      </WindowButton>
                      <WindowButton label={`Close ${app.label}`} danger onClick={() => closeApp(win.id)}>
                        <X className="size-3" strokeWidth={2} />
                      </WindowButton>
                    </div>
                  </div>

                  <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3.5 select-text">
                    <AppContent id={win.id} onOpenExperience={onOpenExperience} />
                  </div>
                </div>
              );
            })}

            <Taskbar
              windows={windows}
              clock={clock}
              onRestore={openApp}
              onReset={resetLayout}
            />
          </>
        ) : (
          <MobileOs
            clock={clock}
            activeApp={mobileApp}
            onOpen={(id) => setMobileApp(id)}
            onClose={() => setMobileApp(null)}
            onOpenExperience={onOpenExperience}
          />
        )}
      </div>

      <p className="text-[11px] leading-relaxed text-ash/70">
        {wide
          ? "Drag a title bar to move a window, double-click it to maximize, or use the taskbar to restore a minimized app. Everything is the same content as the main site."
          : "Tap an app to open it. The mobile version uses a simple launcher instead of draggable windows."}
      </p>
    </div>
  );
}

function WindowButton({
  label,
  onClick,
  children,
  danger,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
      onPointerDown={(event) => event.stopPropagation()}
      className={cn(
        "grid size-5 place-items-center rounded-md border border-white/10 text-ash transition-colors hover:border-white/30 hover:text-bone",
        danger && "hover:border-red-400/50 hover:bg-red-400/10 hover:text-red-300",
      )}
    >
      {children}
    </button>
  );
}

function DesktopIcon({ app, onOpen }: { app: OsApp; onOpen: (id: AppId) => void }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(app.id)}
      className="group flex w-14 flex-col items-center gap-1 rounded-lg px-1 py-1.5 text-center transition-colors hover:bg-white/[0.07]"
    >
      <span
        className={cn(
          "grid size-9 place-items-center rounded-xl border shadow-lg transition-transform duration-300 group-hover:-translate-y-0.5",
          app.accent === "lime"
            ? "border-lime/30 bg-lime/15 text-lime"
            : "border-violet/30 bg-violet/15 text-violet",
        )}
      >
        <app.icon className="size-4" strokeWidth={1.7} />
      </span>
      <span className="text-[9px] leading-tight text-bone/80">{app.short}</span>
    </button>
  );
}

function Taskbar({
  windows,
  clock,
  onRestore,
  onReset,
}: {
  windows: OsWindow[];
  clock: string;
  onRestore: (id: AppId) => void;
  onReset: () => void;
}) {
  return (
    <div className="absolute inset-x-0 bottom-0 z-20 flex h-11 items-center gap-1.5 border-t border-white/12 bg-ink/70 px-2.5 backdrop-blur-xl">
      <span className="hidden items-center gap-1.5 pr-2 text-[9.5px] tracking-[0.16em] text-bone/50 uppercase sm:flex">
        <span className="size-1 rounded-full bg-lime" />
        Apps
      </span>
      <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto">
        {windows.length === 0 ? (
          <span className="px-2 text-[10px] text-ash/60">No windows open</span>
        ) : (
          windows.map((win) => {
            const app = appMap.get(win.id);
            if (!app) return null;
            return (
              <button
                key={win.id}
                type="button"
                onClick={() => onRestore(win.id)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2 py-1 text-[10px] transition-colors",
                  win.minimized
                    ? "border-white/10 text-ash hover:border-white/25 hover:text-bone"
                    : "border-lime/30 bg-lime/10 text-bone",
                )}
              >
                <app.icon className="size-3" strokeWidth={1.9} />
                <span className="hidden sm:inline">{app.short}</span>
              </button>
            );
          })
        )}
      </div>
      <button
        type="button"
        onClick={onReset}
        aria-label="Reset the desktop layout"
        className="grid size-7 shrink-0 place-items-center rounded-md border border-white/10 text-ash transition-colors hover:border-lime/40 hover:text-bone"
      >
        <RotateCcw className="size-3" strokeWidth={1.8} />
      </button>
      <span className="shrink-0 font-mono text-[10px] text-bone/70">{clock || "--:--"}</span>
    </div>
  );
}

function MobileOs({
  clock,
  activeApp,
  onOpen,
  onClose,
  onOpenExperience,
}: {
  clock: string;
  activeApp: AppId | null;
  onOpen: (id: AppId) => void;
  onClose: () => void;
  onOpenExperience: (id: ExperienceId) => void;
}) {
  const app = activeApp ? appMap.get(activeApp) : null;
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeApp) closeRef.current?.focus();
  }, [activeApp]);

  return (
    <div className="absolute inset-0 flex flex-col">
      <div className="flex items-center justify-between px-4 pt-10">
        <div>
          <p className="font-mono text-[9px] tracking-[0.24em] text-bone/50 uppercase">
            bilalOS
          </p>
          <p className="mt-1 font-display text-[1.5rem] leading-none text-bone">
            {clock || "--:--"}
          </p>
        </div>
        <span className="rounded-full border border-white/15 bg-ink/40 px-2.5 py-1 text-[9px] tracking-[0.14em] text-bone/60 uppercase">
          Mobile
        </span>
      </div>

      <div className="grid flex-1 grid-cols-4 content-start gap-x-2 gap-y-4 overflow-y-auto px-3 pt-8 pb-12">
        {apps.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpen(item.id)}
            className="flex flex-col items-center gap-1.5 rounded-xl py-1.5 transition-colors active:bg-white/10"
          >
            <span
              className={cn(
                "grid size-11 place-items-center rounded-2xl border shadow-lg",
                item.accent === "lime"
                  ? "border-lime/30 bg-lime/15 text-lime"
                  : "border-violet/30 bg-violet/15 text-violet",
              )}
            >
              <item.icon className="size-[18px]" strokeWidth={1.7} />
            </span>
            <span className="text-[9.5px] leading-tight text-bone/80">{item.short}</span>
          </button>
        ))}
      </div>

      {app ? (
        <div
          role="dialog"
          aria-label={`${app.label} app`}
          className="absolute inset-0 z-20 flex flex-col bg-ink/97 backdrop-blur-xl"
        >
          <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "grid size-6 place-items-center rounded-lg",
                  app.accent === "lime"
                    ? "bg-lime/15 text-lime"
                    : "bg-violet/15 text-violet",
                )}
              >
                <app.icon className="size-3.5" strokeWidth={1.9} />
              </span>
              <span className="text-[13px] text-bone">{app.label}</span>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={`Close ${app.label}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[11px] text-ash"
            >
              <X className="size-3" strokeWidth={2} />
              Close
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 select-text">
            <AppContent id={app.id} onOpenExperience={onOpenExperience} />
          </div>
        </div>
      ) : null}
    </div>
  );
}

function AppContent({
  id,
  onOpenExperience,
}: {
  id: AppId;
  onOpenExperience: (id: ExperienceId) => void;
}) {
  if (id === "about") {
    return (
      <div className="space-y-3">
        <p className="text-[12.5px] leading-relaxed text-bone/85">
          {personal.about.biography[0]}
        </p>
        <dl className="grid gap-2 sm:grid-cols-2">
          {personal.about.facts.map((fact) => (
            <div key={fact.label} className="rounded-lg border border-white/10 bg-white/[0.02] p-2.5">
              <dt className="font-mono text-[8.5px] tracking-[0.18em] text-ash/70 uppercase">
                {fact.label}
              </dt>
              <dd className="mt-1 text-[11.5px] leading-snug text-bone/80">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <Link href="/about" className="inline-flex items-center gap-1 text-[11.5px] text-lime">
          Read the full about page
          <ArrowUpRight className="size-3" strokeWidth={2} />
        </Link>
      </div>
    );
  }

  if (id === "projects") {
    return (
      <div className="space-y-1.5">
        {projects.map((project) => (
          <div
            key={project.slug}
            className="flex items-center justify-between gap-3 rounded-lg border border-white/8 bg-white/[0.02] px-2.5 py-2"
          >
            <div className="min-w-0">
              <p className="truncate text-[11.5px] text-bone">{project.name}</p>
              <p className="truncate text-[9.5px] text-ash/70">{project.category}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <Link
                href={`/projects/${project.slug}`}
                className="rounded-md border border-white/10 px-2 py-1 text-[9.5px] text-ash hover:border-lime/40 hover:text-bone"
              >
                Case study
              </Link>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Open ${project.name} live`}
                  className="grid size-6 place-items-center rounded-md border border-white/10 text-ash hover:border-lime/40 hover:text-lime"
                >
                  <ArrowUpRight className="size-3" strokeWidth={2} />
                </a>
              ) : null}
            </div>
          </div>
        ))}
        <Link href="/projects" className="mt-2 inline-flex items-center gap-1 text-[11.5px] text-lime">
          All projects
          <ArrowUpRight className="size-3" strokeWidth={2} />
        </Link>
      </div>
    );
  }

  if (id === "skills") {
    return (
      <div className="space-y-3">
        {(["frontend", "backend", "database", "creative", "tools"] as const).map((category) => (
          <div key={category}>
            <p className="font-mono text-[8.5px] tracking-[0.18em] text-ash/70 uppercase">
              {categoryLabel[category]}
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1">
              {skills
                .filter((skill) => skill.category === category)
                .map((skill) => (
                  <span
                    key={skill.name}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[10px] text-bone/80"
                  >
                    {skill.name}
                  </span>
                ))}
            </div>
          </div>
        ))}
        <Link href="/skills" className="inline-flex items-center gap-1 text-[11.5px] text-lime">
          Full skills page
          <ArrowUpRight className="size-3" strokeWidth={2} />
        </Link>
      </div>
    );
  }

  if (id === "journey") {
    return (
      <ol className="space-y-2">
        {milestones.map((milestone) => (
          <li key={milestone.id} className="rounded-lg border border-white/10 bg-white/[0.02] p-2.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11.5px] text-bone">{milestone.title}</p>
              <span
                className={cn(
                  "shrink-0 rounded-full border px-1.5 py-0.5 text-[8.5px] uppercase",
                  milestone.state === "upcoming"
                    ? "border-violet/35 text-violet"
                    : milestone.state === "ongoing"
                      ? "border-lime/35 text-lime"
                      : "border-white/12 text-ash",
                )}
              >
                {stateLabel[milestone.state]}
              </span>
            </div>
            <p className="mt-1 line-clamp-2 text-[10.5px] leading-relaxed text-ash">
              {milestone.description}
            </p>
          </li>
        ))}
      </ol>
    );
  }

  if (id === "achievements") {
    return (
      <div className="space-y-2">
        {accomplishments.map((item) => (
          <div key={item.id} className="rounded-lg border border-white/10 bg-white/[0.02] p-2.5">
            <p className="text-[11.5px] text-bone">{item.title}</p>
            <p className="mt-1 text-[10.5px] leading-relaxed text-ash">{item.detail}</p>
          </div>
        ))}
        <p className="text-[10px] text-ash/60">
          Only completed work is listed. No grades, certificates or awards are claimed
          beyond Matriculation and the Saylani programme.
        </p>
      </div>
    );
  }

  if (id === "resume") {
    return (
      <div className="space-y-3">
        <p className="text-[12px] leading-relaxed text-bone/85">{resume.summary}</p>
        <ul className="space-y-1">
          {resume.highlights.map((item) => (
            <li key={item} className="flex gap-2 text-[10.5px] leading-relaxed text-ash">
              <span className="mt-1.5 size-1 shrink-0 rounded-full bg-lime" />
              {item}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/resume"
            className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1.5 text-[10.5px] font-medium text-ink"
          >
            <FileText className="size-3" strokeWidth={2} />
            Open resume
          </Link>
          <a
            href={resume.resumePath}
            download
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[10.5px] text-bone"
          >
            <Download className="size-3" strokeWidth={2} />
            PDF
          </a>
        </div>
      </div>
    );
  }

  if (id === "contact") {
    return (
      <div className="space-y-2">
        {personal.email ? (
          <a
            href={`mailto:${personal.email}`}
            className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.02] p-2.5 text-[11.5px] text-bone hover:border-lime/40"
          >
            <Mail className="size-3.5 text-lime" strokeWidth={1.8} />
            {personal.email}
          </a>
        ) : null}
        {personal.phone ? (
          <a
            href={`tel:${personal.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.02] p-2.5 text-[11.5px] text-bone hover:border-lime/40"
          >
            <Phone className="size-3.5 text-lime" strokeWidth={1.8} />
            {personal.phone}
          </a>
        ) : null}
        {personal.location ? (
          <p className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.02] p-2.5 text-[11.5px] text-bone/80">
            <MapPin className="size-3.5 text-violet" strokeWidth={1.8} />
            {personal.location}
          </p>
        ) : null}
        <div className="flex flex-wrap gap-2 pt-1">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1.5 text-[10.5px] font-medium text-ink"
          >
            Contact form
            <ArrowUpRight className="size-3" strokeWidth={2} />
          </Link>
          {profile.links.github.url ? (
            <a
              href={profile.links.github.url}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[10.5px] text-bone"
            >
              GitHub
            </a>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-[12px] leading-relaxed text-bone/85">
        The museum has five rooms: projects, skills, achievements, creative
        experiments and the learning journey. It is the same content, presented as
        galleries.
      </p>
      <button
        type="button"
        onClick={() => onOpenExperience("museum")}
        className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3.5 py-2 text-[11px] font-medium text-ink"
      >
        <Landmark className="size-3.5" strokeWidth={2} />
        Enter the museum
      </button>
    </div>
  );
}
