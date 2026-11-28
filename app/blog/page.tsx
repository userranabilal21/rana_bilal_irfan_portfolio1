import type { Metadata } from "next";
import { BlogIndex } from "@/components/blog/BlogIndex";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { postsByDate } from "@/data/blog";
import { shell, sectionPadding } from "@/lib/constants";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Technical notes on the code behind this portfolio: React, Next.js, TypeScript, GSAP animation and WebGL, written from the actual implementation.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <section className={cn(shell, sectionPadding, "relative scroll-mt-24 pt-32 sm:pt-36")}>
      <SectionHeading
        as="h1"
        index="13"
        eyebrow="Blog"
        title={
          <>
            Notes from{" "}
            <span className="text-gradient">the actual build.</span>
          </>
        }
        description="Technical write-ups about the implementation in this repository — animation systems, scroll choreography and the decisions behind them. Only finished notes are published; drafts stay unpublished."
        action={
          <div className="flex items-center gap-2 rounded-full border border-white/10 px-3.5 py-2 text-[11px] text-ash">
            <span className="relative size-1.5 rounded-full bg-lime status-dot" />
            {postsByDate.length} {postsByDate.length === 1 ? "article" : "articles"}
          </div>
        }
      />

      <div className="mt-12">
        <BlogIndex />
      </div>
    </section>
  );
}
