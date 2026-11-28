"use client";

import { Canvas, type CanvasProps } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * WebGL canvas that only renders while it is on screen.
 *
 * Every scene on this site animates continuously, so a page with several
 * canvases kept the GPU busy even after they had been scrolled far out of view.
 * This wrapper drops the loop to `demand` (draw on change instead of every
 * frame) when the canvas leaves the viewport or the tab is hidden, and starts
 * it again on the next intersection.
 */
export function SceneCanvas({
  className,
  children,
  ...props
}: CanvasProps & { className?: string }) {
  const container = useRef<HTMLDivElement>(null);
  const visible = useRef(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const element = container.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      setActive(!document.hidden);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        setActive(entry.isIntersecting && !document.hidden);
      },
      { rootMargin: "160px" },
    );
    observer.observe(element);

    const onVisibilityChange = () =>
      setActive(visible.current && !document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div ref={container} className={cn("h-full w-full", className)}>
      <Canvas frameloop={active ? "always" : "demand"} {...props}>
        {children}
      </Canvas>
    </div>
  );
}
