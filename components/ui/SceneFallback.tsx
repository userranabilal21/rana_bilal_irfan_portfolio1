import { cn } from "@/lib/utils";

export function SceneFallback({
  label = "Preparing 3D scene",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex size-full flex-col items-center justify-center gap-4",
        className,
      )}
      role="status"
      aria-live="polite"
    >
      <span className="relative flex size-14 items-center justify-center">
        <span className="absolute inset-0 animate-spin rounded-full border border-white/10 border-t-lime [animation-duration:2.4s]" />
        <span className="size-1.5 rounded-full bg-lime" />
      </span>
      <span className="text-[10px] tracking-[0.28em] text-ash uppercase">
        {label}
      </span>
    </div>
  );
}
