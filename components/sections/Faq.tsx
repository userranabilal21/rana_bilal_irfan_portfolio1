"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import { useState } from "react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs } from "@/data/faq";
import { EASE, shell, sectionPadding } from "@/lib/constants";
import { cn } from "@/lib/utils";

type FaqProps = {
  /** Show only the first N questions (homepage preview). */
  limit?: number;
  /** Render the "View all questions" link. */
  showAllLink?: boolean;
  /** `h1` when this section is the page's primary title (see /faq). */
  headingAs?: "h1" | "h2";
};

export function Faq({ limit, showAllLink = false, headingAs = "h2" }: FaqProps) {
  const reduced = useReducedMotion();
  const items = typeof limit === "number" ? faqs.slice(0, limit) : faqs;
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_85%_0%,rgba(197,255,69,0.05),transparent_70%)]"
      />

      <div className={cn(shell, sectionPadding, "relative")}>
        <SectionHeading
          as={headingAs}
          index="11"
          eyebrow="FAQ"
          title={
            <>
              Questions, {" "}
              <span className="text-gradient">answered.</span>
            </>
          }
          description="Answers about my background, skills, projects and how to get in touch."
          action={
            showAllLink ? (
              <Link
                href="/faq"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[12.5px] text-bone transition-colors hover:border-lime/40 hover:bg-white/[0.04]"
              >
                View all questions
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.8}
                />
              </Link>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3.5 py-2 text-[11px] text-ash">
                <span className="relative size-1.5 rounded-full bg-lime status-dot" />
                {faqs.length} questions
              </span>
            )
          }
        />

        <ScrollReveal className="mt-12" delay={0.05}>
          <ul className="border-y border-white/10">
            {items.map((item, index) => {
              const isOpen = open === item.id;
              const panelId = `faq-panel-${item.id}`;
              const buttonId = `faq-button-${item.id}`;

              return (
                <li key={item.id} className="border-b border-white/10 last:border-b-0">
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : item.id)}
                      className={cn(
                        "group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors",
                        isOpen ? "text-bone" : "text-bone/80 hover:text-bone",
                      )}
                    >
                      <span className="flex min-w-0 items-baseline gap-4">
                        <span className="shrink-0 font-mono text-[10px] text-lime">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[15px] leading-snug tracking-[-0.01em] sm:text-[16.5px]">
                          {item.question}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border transition-all duration-300",
                          isOpen
                            ? "rotate-45 border-lime/50 bg-lime text-ink"
                            : "border-white/15 text-ash group-hover:border-lime/40 group-hover:text-lime",
                        )}
                      >
                        <Plus className="size-3.5" strokeWidth={2} />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="panel"
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={reduced ? undefined : { height: 0, opacity: 0 }}
                        animate={
                          reduced ? undefined : { height: "auto", opacity: 1 }
                        }
                        exit={reduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="max-w-2xl space-y-3 pb-6 pl-9 text-[13.5px] leading-relaxed text-ash">
                          {item.answer.map((paragraph) => (
                            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}
