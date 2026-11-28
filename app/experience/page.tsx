import type { Metadata } from "next";
import { Info } from "lucide-react";
import { Experience } from "@/components/sections/Experience";

export const metadata: Metadata = {
  title: "Experience & Learning Journey",
  description:
    "The learning timeline behind the portfolio: web foundations, React and TypeScript, Java, full-stack work with Node and PostgreSQL, 3D, and current AI exploration.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <div className="pt-10 sm:pt-14">
      <Experience headingAs="h1" />
      <div className="mx-auto w-full max-w-[88rem] px-5 pb-16 sm:px-8 lg:px-12">
        <p className="flex items-start gap-2 text-[11.5px] leading-relaxed text-ash/70">
          <Info className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.7} />
          This is a learning record, not an employment history. Completed,
          ongoing and upcoming steps are labelled as such.
        </p>
      </div>
    </div>
  );
}
