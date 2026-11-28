import type { Metadata } from "next";
import { CreativeShowcase } from "@/components/sections/CreativeShowcase";
import { Projects } from "@/components/sections/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Twelve live websites and web apps — restaurant and retail sites, tools, a 3D browser game and more — in the scroll-driven showcase, plus the creative 3D playground.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <div className="pt-16 sm:pt-20" />
      {/*
       * The page opens straight into the full-bleed pinned showcase, so the
       * route's primary heading is visually hidden: screen readers and search
       * engines still get exactly one h1, and the visible design is untouched.
       * Individual project titles stay h2 inside the slides.
       */}
      <h1 className="sr-only">
        Projects — twelve live websites and web apps
      </h1>
      <Projects />
      <CreativeShowcase />
    </>
  );
}
