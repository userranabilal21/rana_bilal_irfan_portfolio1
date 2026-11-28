import Link from "next/link";
import {
  ArrowUpRight,
  Box,
  Code2,
  Layers,
  PenTool,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatPkr, pricing, pricingNote } from "@/data/pricing";
import { services } from "@/data/services";
import { shell, sectionPadding } from "@/lib/constants";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  code: Code2,
  layers: Layers,
  box: Box,
  smartphone: Smartphone,
  pen: PenTool,
  sparkles: Sparkles,
};

type ServicesProps = {
  /** `h1` when this section is the page's primary title (see /services). */
  headingAs?: "h1" | "h2";
};

export function Services({ headingAs = "h2" }: ServicesProps) {
  return (
    <section id="services" className={cn(shell, sectionPadding, "scroll-mt-24")}>
      <SectionHeading
        as={headingAs}
        index="05"
        eyebrow="Services"
        title={
          <>
            What I can build{" "}
            <span className="text-gradient">for your next project.</span>
          </>
        }
        description="Frontend, full-stack and interactive work, scoped around what the project actually needs."
        action={
          <div className="text-[11px] text-ash">
            <p className="uppercase tracking-[0.2em]">Working with</p>
            <p className="mt-1 text-bone/70">Studios · Startups · Individuals</p>
          </div>
        }
      />

      <div className="mt-8 rounded-[1.4rem] border border-white/10 bg-white/[0.02] p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] tracking-[0.22em] text-ash uppercase">
              Estimated starting prices
            </p>
            <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-bone/70">
              {pricingNote}
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-full bg-lime px-5 text-[13.5px] font-medium text-ink transition-colors hover:bg-[#d4ff70]"
          >
            Request a quote
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2}
            />
          </Link>
        </div>

        <ul className="mt-6 grid gap-x-8 gap-y-4 md:grid-cols-2">
          {pricing.map((item) => (
            <li key={item.id} className="border-t border-white/10 pt-3">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="text-[13px] text-bone">{item.title}</p>
                <p className="font-mono text-[10.5px] text-lime sm:text-[11px]">
                  {formatPkr(item.min)} – {formatPkr(item.max)}
                </p>
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-ash">
                {item.scope}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = icons[service.icon] ?? Sparkles;

          return (
            <ScrollReveal
              key={service.id}
              delay={index * 0.05}
              className={cn(
                "shimmer-border group relative flex flex-col overflow-hidden rounded-[1.4rem] border border-white/10 bg-white/[0.02] p-6 transition-colors duration-500 hover:border-white/20 hover:bg-white/[0.035]",
                service.featured && "sm:col-span-1",
              )}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -top-24 h-40 bg-[radial-gradient(60%_100%_at_50%_100%,rgba(197,255,69,0.10),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="flex items-start justify-between">
                <span className="grid size-11 place-items-center rounded-2xl border border-white/10 bg-ink/60 text-bone transition-colors duration-500 group-hover:border-lime/35 group-hover:text-lime">
                  <Icon className="size-5" strokeWidth={1.5} />
                </span>
                <span className="font-mono text-[10px] text-ash/60">
                  0{index + 1}
                </span>
              </div>

              <h3 className="mt-7 text-[1.3rem] leading-tight tracking-[-0.02em]">
                {service.title}
              </h3>
              <p className="mt-2.5 text-[13px] leading-relaxed text-ash">
                {service.description}
              </p>

              <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-white/8 pt-4">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 px-2.5 py-1 text-[10.5px] text-bone/60"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
