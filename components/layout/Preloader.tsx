"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Logomark } from "@/components/ui/Logomark";
import { personal } from "@/data/personal";
import { EASE, PRELOADER_KEY } from "@/lib/constants";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (sessionStorage.getItem(PRELOADER_KEY) === "1" || reduced) {
      sessionStorage.setItem(PRELOADER_KEY, "1");
      setProgress(100);
      setVisible(false);
      return;
    }

    // Restartable on purpose: React Strict Mode mounts, unmounts and mounts
    // again, and the cleanup below cancels this run, so the second run must be
    // able to schedule its own frames.
    // Short by design: the loader is a flourish, not a loading gate. The page
    // underneath is already rendered and interactive.
    const duration = 650;
    const start = performance.now();
    let frame = 0;
    let hideTimer = 0;

    // Safety net: browsers throttle or suspend requestAnimationFrame for
    // hidden tabs, which must never leave a visitor stuck on the loader.
    const release = () => {
      sessionStorage.setItem(PRELOADER_KEY, "1");
      setProgress(100);
      setVisible(false);
    };
    const fallback = window.setTimeout(release, duration + 600);

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        frame = requestAnimationFrame(tick);
        return;
      }

      sessionStorage.setItem(PRELOADER_KEY, "1");
      hideTimer = window.setTimeout(() => setVisible(false), 220);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(hideTimer);
      window.clearTimeout(fallback);
    };
  }, [reduced]);

  useEffect(() => {
    if (!visible) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] flex flex-col overflow-hidden bg-ink"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease: EASE }}
          role="status"
          aria-live="polite"
          aria-label={`Loading portfolio — ${progress}%`}
        >
          <div className="grid-backdrop absolute inset-0 opacity-70" aria-hidden="true" />
          <div
            className="absolute top-1/2 left-1/2 size-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(197,255,69,0.08),transparent_62%)]"
            aria-hidden="true"
          />

          <div className="relative flex items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8">
            <span className="max-w-[62%] truncate text-[11px] tracking-[0.28em] text-ash uppercase">
              {personal.role}
            </span>
            <span className="text-[11px] tracking-[0.28em] text-ash uppercase">
              Portfolio
            </span>
          </div>

          <div className="relative flex flex-1 items-center justify-center">
            <svg
              className="absolute size-[min(78vw,34rem)] animate-[spin_26s_linear_infinite] text-white/10"
              viewBox="0 0 200 200"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="100"
                cy="100"
                r="92"
                stroke="currentColor"
                strokeWidth="0.5"
                strokeDasharray="2 7"
              />
              <circle
                cx="100"
                cy="100"
                r="72"
                stroke="currentColor"
                strokeWidth="0.4"
              />
              <circle cx="100" cy="8" r="2" fill="#C5FF45" />
              <circle cx="172" cy="100" r="1.4" fill="#A78BFA" />
            </svg>

            <div className="relative flex flex-col items-center">
              <div className="relative">
                <Logomark
                  size={320}
                  className="h-auto w-[min(46vw,15rem)] drop-shadow-[0_0_70px_rgba(197,255,69,0.22)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 block bg-ink/75"
                  style={{ clipPath: `inset(${100 - progress}% 0 0 0)` }}
                />
              </div>
              <span className="mt-8 font-mono text-[10px] tracking-[0.34em] text-ash uppercase">
                {progress < 100 ? "Assembling scene" : "Ready"}
              </span>
            </div>
          </div>

          <div className="relative px-6 pb-7 sm:px-10 sm:pb-9">
            <div className="flex items-end justify-between gap-6">
              <div className="flex items-center gap-2.5 text-[11px] text-ash">
                <span className="relative size-1.5 rounded-full bg-lime status-dot" />
                Loading experience
              </div>
              <span className="font-display text-4xl leading-none tracking-[-0.04em] tabular-nums sm:text-5xl">
                {String(progress).padStart(3, "0")}
                <span className="ml-0.5 text-lg text-ash">%</span>
              </span>
            </div>

            <div className="mt-5 h-px w-full overflow-hidden bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-lime/40 via-lime to-violet transition-[width] duration-150 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
