import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: string[];
  className?: string;
  separator?: string;
};

/**
 * CSS-only infinite marquee. The duplicated copy is hidden from assistive
 * technology, and the strip pauses when hovered.
 */
export function Marquee({ items, className, separator = "✦" }: MarqueeProps) {
  return (
    <div
      className={cn(
        "relative flex w-full overflow-hidden border-y border-white/10 py-4",
        className,
      )}
    >
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex items-center"
            aria-hidden={copy === 1 ? true : undefined}
          >
            {items.map((item, index) => (
              <span
                key={`${copy}-${item}-${index}`}
                className="flex items-center gap-6 pr-6 text-[13px] tracking-[0.02em] whitespace-nowrap text-ash"
              >
                {item}
                <span className="text-lime/50" aria-hidden="true">
                  {separator}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <span className="sr-only">{items.join(", ")}</span>
    </div>
  );
}
