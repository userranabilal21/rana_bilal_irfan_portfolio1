import type { Metadata } from "next";
import { CreativeShowcase } from "@/components/sections/CreativeShowcase";
import { Projects } from "@/components/sections/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "FinScope, ConnectNova, the Tax Cover Slip Generator and this 3D portfolio — the full scroll-driven showcase plus the creative 3D playground.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <div className="pt-16 sm:pt-20" />
      <Projects />
      <CreativeShowcase />
    </>
  );
}
