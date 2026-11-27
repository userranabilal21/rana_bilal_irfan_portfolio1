import type { ReactNode } from "react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  align?: "left" | "center";
  action?: ReactNode;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
  align = "left",
  action,
}: SectionHeadingProps) {
  return (
    <ScrollReveal
      className={cn(
        "flex flex-col gap-8 md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={align === "center" ? "mx-auto text-center" : undefined}>
        <div
          className={cn(
            "flex items-center gap-3 text-[11px] font-medium tracking-[0.26em] text-ash uppercase",
            align === "center" && "justify-center",
          )}
        >
          <span className="text-lime">{index}</span>
          <span className="h-px w-10 bg-white/20" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="mt-5 max-w-3xl text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.02]">
          {title}
        </h2>
        {description ? (
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-ash">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </ScrollReveal>
  );
}
