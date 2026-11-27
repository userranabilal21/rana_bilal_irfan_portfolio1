"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import {
  useCallback,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { useCoarsePointer } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  /** Maximum travel in pixels. */
  strength?: number;
};

/**
 * Wraps a single interactive element and pulls it gently toward the cursor.
 * Resets on leave, and is completely inert for touch and reduced-motion users.
 */
export function MagneticButton({
  children,
  className,
  strength = 14,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const coarse = useCoarsePointer();
  const [enabled, setEnabled] = useState(false);

  const x = useSpring(0, { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 18, mass: 0.4 });

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (reduced || coarse || event.pointerType !== "mouse") return;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width - 0.5;
      const relY = (event.clientY - rect.top) / rect.height - 0.5;
      x.set(relX * strength * 2);
      y.set(relY * strength * 1.4);
      setEnabled(true);
    },
    [coarse, reduced, strength, x, y],
  );

  const reset = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      onBlur={reset}
      style={enabled ? { x, y } : undefined}
      className={cn("magnetic inline-flex", className)}
    >
      {children}
    </motion.div>
  );
}
