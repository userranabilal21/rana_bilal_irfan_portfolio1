"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type DeferredSceneProps = {
  children: ReactNode;
  /** Placeholder shown before mount. Should fill the same box to avoid shift. */
  fallback?: ReactNode;
  /** "visible" waits for the section to approach the viewport; "idle" waits for first idle. */
  mode?: "visible" | "idle";
  /** How far before the viewport the scene may start downloading. */
  rootMargin?: string;
  className?: string;
};

/**
 * Keeps heavy WebGL code out of the initial load path.
 *
 * `dynamic(..., { ssr: false })` only splits the chunk — it still fires the
 * network request as soon as the component renders, which for below-the-fold
 * sections means during the first load. This wrapper postpones the render (and
 * therefore the chunk request) until the scene is actually near the viewport,
 * or until the browser is idle for the hero.
 */
export function DeferredScene({
  children,
  fallback = null,
  mode = "visible",
  rootMargin = "280px",
  className,
}: DeferredSceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (mode === "idle") {
      const start = () => setReady(true);
      const ric = (
        window as Window & {
          requestIdleCallback?: (
            callback: () => void,
            options?: { timeout: number },
          ) => number;
          cancelIdleCallback?: (handle: number) => void;
        }
      ).requestIdleCallback;

      if (typeof ric === "function") {
        const handle = ric(start, { timeout: 2000 });
        return () => {
          (
            window as Window & { cancelIdleCallback?: (id: number) => void }
          ).cancelIdleCallback?.(handle);
        };
      }

      const timer = window.setTimeout(start, 1200);
      return () => window.clearTimeout(timer);
    }

    const el = ref.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      setReady(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mode, rootMargin]);

  return (
    <div ref={ref} className={className}>
      {ready ? children : fallback}
    </div>
  );
}
