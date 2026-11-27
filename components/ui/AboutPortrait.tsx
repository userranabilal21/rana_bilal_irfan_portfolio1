import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * The real portrait, kept unedited and framed as part of the interface.
 * `next/image` serves it responsively; the hover treatment is pure CSS so it
 * costs no JavaScript and is disabled for reduced-motion visitors.
 */
export function AboutPortrait({ className }: { className?: string }) {
  return (
    <figure
      className={cn(
        "group relative overflow-hidden rounded-[1.4rem] border border-white/10 bg-white/[0.02] p-2",
        "transition-colors duration-500 hover:border-lime/30",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(140deg,rgba(197,255,69,0.12),transparent_42%,rgba(167,139,250,0.12))] opacity-70"
      />

      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.05rem] sm:aspect-[3/4]">
        <Image
          src="/images/profile.jpg"
          alt="Rana Muhammad Bilal Irfan — Junior Full Stack Developer"
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
          className="object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[1.05rem] ring-1 ring-white/15 ring-inset"
        />

        <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-full border border-white/12 bg-ink/60 px-3 py-1.5 backdrop-blur-md">
          <span className="min-w-0">
            <span className="block truncate text-[11.5px] leading-tight text-bone">
              Rana Muhammad Bilal Irfan
            </span>
            <span className="block truncate font-mono text-[9px] tracking-[0.14em] text-lime/80 uppercase">
              Junior Full Stack Developer
            </span>
          </span>
          <span
            className="size-1.5 shrink-0 rounded-full bg-lime shadow-[0_0_12px_2px_rgba(197,255,69,0.45)]"
            aria-hidden="true"
          />
        </figcaption>
      </div>
    </figure>
  );
}
