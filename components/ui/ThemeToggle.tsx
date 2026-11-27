"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, mounted, toggleTheme } = useTheme();
  const reduced = useReducedMotion();
  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      aria-pressed={isLight}
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className={cn(
        "relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border border-white/15 bg-white/[0.03] text-bone transition-colors duration-300 hover:border-lime/50 hover:text-lime",
        className,
      )}
    >
      {!mounted ? (
        <Moon className="size-4 opacity-70" strokeWidth={1.8} />
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          {isLight ? (
            <motion.span
              key="sun"
              initial={reduced ? { opacity: 1 } : { opacity: 0, rotate: -65, scale: 0.6 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, rotate: 65, scale: 0.6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="grid place-items-center"
            >
              <Sun className="size-4 text-lime" strokeWidth={1.9} />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={reduced ? { opacity: 1 } : { opacity: 0, rotate: 65, scale: 0.6 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, rotate: -65, scale: 0.6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="grid place-items-center"
            >
              <Moon className="size-4" strokeWidth={1.8} />
            </motion.span>
          )}
        </AnimatePresence>
      )}
    </button>
  );
}
