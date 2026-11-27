"use client";

import type Lenis from "lenis";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type ScrollTarget = string | number;
type ScrollOptions = { offset?: number; immediate?: boolean };

type SmoothScrollApi = {
  scrollTo: (target: ScrollTarget, options?: ScrollOptions) => void;
  stop: () => void;
  start: () => void;
};

const SmoothScrollContext = createContext<SmoothScrollApi | null>(null);

export function useSmoothScroll(): SmoothScrollApi {
  const context = useContext(SmoothScrollContext);
  const reduced = useReducedMotion();

  const fallback = useCallback(
    (target: ScrollTarget, options?: ScrollOptions) => {
      if (typeof window === "undefined") return;
      const offset = options?.offset ?? 0;

      if (typeof target === "number") {
        window.scrollTo({ top: target + offset, behavior: reduced ? "auto" : "smooth" });
        return;
      }

      const el = document.querySelector<HTMLElement>(target);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
    },
    [reduced],
  );

  if (!context) {
    return { scrollTo: fallback, stop: () => {}, start: () => {} };
  }

  return context;
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    // Lenis is a desktop enhancement. On touch devices the native scroller is
    // smoother and costs no permanent rAF loop, so it is left alone there.
    if (!window.matchMedia("(pointer: fine)").matches) return;

    // Loaded on demand: smooth scrolling is an enhancement, so its code should
    // not sit in the initial bundle. Anchors still work while it loads.
    let cancelled = false;
    let frame = 0;
    let instance: Lenis | null = null;
    let onScroll: (() => void) | null = null;

    void (async () => {
      const { default: SmoothScroll } = await import("lenis");
      if (cancelled) return;

      const lenis = new SmoothScroll({
        duration: 1.15,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.6,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });

      instance = lenis;
      lenisRef.current = lenis;
      frame = requestAnimationFrame(function loop(time: number) {
        lenis.raf(time);
        frame = requestAnimationFrame(loop);
      });

      onScroll = () => {
        window.dispatchEvent(new CustomEvent("portfolio:scroll"));
      };
      lenis.on("scroll", onScroll);
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      if (instance && onScroll) instance.off("scroll", onScroll);
      instance?.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  const scrollTo = useCallback(
    (target: ScrollTarget, options?: ScrollOptions) => {
      const offset = options?.offset ?? 0;
      const lenis = lenisRef.current;

      if (lenis) {
        lenis.scrollTo(target, {
          offset,
          duration: options?.immediate ? 0 : 1.25,
          immediate: options?.immediate,
        });
        return;
      }

      if (typeof window === "undefined") return;
      if (typeof target === "number") {
        window.scrollTo({ top: target + offset, behavior: "auto" });
        return;
      }
      const el = document.querySelector<HTMLElement>(target);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
    },
    [reduced],
  );

  const api: SmoothScrollApi = {
    scrollTo,
    stop: () => lenisRef.current?.stop(),
    start: () => lenisRef.current?.start(),
  };

  return (
    <SmoothScrollContext.Provider value={api}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
