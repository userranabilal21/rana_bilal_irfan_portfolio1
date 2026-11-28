"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, DoorOpen, Sparkles, Terminal, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { secretNotes } from "@/data/experiences";
import { EASE } from "@/lib/constants";
import { cn } from "@/lib/utils";

const secrets = [
  "The whole site is built from static data and browser code — no account, no newsletter pop-up.",
  "The project data lives in one typed file. Adding a project updates the grid, the case-study route, the resume and this room.",
  "The 3D scenes cap their pixel ratio at 1.65 and skip post-processing, because a portfolio should not melt a laptop.",
  "Every reduced-motion media query in this site is real: nothing moves if your system asks it not to.",
];

export function SecretRoom({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState<number | null>(null);

  useEffect(() => {
    if (!open) return;

    restoreRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => closeRef.current?.focus(), 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      restoreRef.current?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="secret-room"
          initial={reduced ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[95] flex items-start justify-center overflow-y-auto bg-[#050604]/94 px-4 py-8 backdrop-blur-xl sm:items-center sm:py-10"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 bg-[radial-gradient(60%_50%_at_50%_20%,rgba(197,255,69,0.10),transparent_70%),radial-gradient(50%_40%_at_80%_80%,rgba(167,139,250,0.12),transparent_70%)]"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="secret-room-title"
            initial={reduced ? undefined : { opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: 10 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="relative w-full max-w-3xl overflow-hidden rounded-[1.4rem] border border-white/15 bg-[#0b0d09] shadow-[0_60px_160px_-40px_rgba(0,0,0,1)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-full border border-lime/30 bg-lime/10 text-lime">
                  <DoorOpen className="size-4" strokeWidth={1.8} />
                </span>
                <div>
                  <p className="font-mono text-[8.5px] tracking-[0.24em] text-lime/80 uppercase">
                    You found it
                  </p>
                  <h2 id="secret-room-title" className="mt-0.5 text-[1.15rem] leading-tight text-bone">
                    The secret developer room
                  </h2>
                </div>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[11px] text-bone transition-colors hover:border-lime/40"
              >
                <X className="size-3" strokeWidth={2} />
                Leave
              </button>
            </div>

            <div className="max-h-[70vh] overflow-y-auto p-5">
              <p className="max-w-xl text-[12.5px] leading-relaxed text-ash">
                No puzzle, no reward gate — just the notes I would tell you if we
                were pair programming. Close this and everything is exactly where
                it was.
              </p>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {secretNotes.map((note) => (
                  <div
                    key={note.id}
                    className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5"
                  >
                    <p className="text-[12px] text-bone">{note.title}</p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-ash">{note.body}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-violet/25 bg-violet/[0.06] p-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Terminal className="size-3.5 text-violet" strokeWidth={1.9} />
                    <p className="text-[12px] text-bone">One small easter egg</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setRevealed(
                        revealed === null ? Math.floor(Math.random() * secrets.length) : null,
                      )
                    }
                    className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] text-bone/80 transition-colors hover:border-violet/50"
                  >
                    {revealed === null ? "Press this" : "Hide"}
                  </button>
                </div>
                {revealed !== null ? (
                  <motion.p
                    key={revealed}
                    initial={reduced ? undefined : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-2.5 flex items-start gap-2 font-mono text-[10.5px] leading-relaxed text-violet"
                  >
                    <Sparkles className="mt-0.5 size-3 shrink-0" strokeWidth={2} />
                    {secrets[revealed]}
                  </motion.p>
                ) : (
                  <p className="mt-2.5 text-[10.5px] text-ash/60">
                    It reveals a note. That is the whole trick.
                  </p>
                )}
              </div>

              <div className="mt-5 flex flex-col gap-2 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/projects#playground"
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[11px] text-bone transition-colors hover:border-lime/40",
                    )}
                  >
                    Creative playground
                    <ArrowUpRight className="size-3" strokeWidth={2} />
                  </Link>
                  <Link
                    href="/experiences"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-[11px] text-bone transition-colors hover:border-lime/40"
                  >
                    All experiences
                  </Link>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 self-start rounded-full bg-lime px-3.5 py-2 text-[11px] font-medium text-ink sm:self-auto"
                >
                  <ArrowLeft className="size-3" strokeWidth={2.2} />
                  Back to the portfolio
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
