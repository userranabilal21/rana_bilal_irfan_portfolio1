export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function lerp(from: number, to: number, amount: number): number {
  return from + (to - from) * amount;
}

/** True only in a browser and when the viewport is at least `px` wide. */
export function isWideViewport(px = 1024): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(`(min-width: ${px}px)`).matches;
}
