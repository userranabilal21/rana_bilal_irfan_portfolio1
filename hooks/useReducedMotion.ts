"use client";

import { useMediaQuery } from "@/hooks/useMediaQuery";

/** True when the visitor asked for reduced motion. */
export function useReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

/** True for touch-first devices, where hover effects are meaningless. */
export function useCoarsePointer(): boolean {
  return useMediaQuery("(hover: none), (pointer: coarse)");
}
