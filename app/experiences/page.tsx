import type { Metadata } from "next";
import { ExperienceHub } from "@/components/experiences/ExperienceHub";

export const metadata: Metadata = {
  title: "Interactive experiences",
  description:
    "Ten optional interactive experiences built on the same portfolio content: a desktop OS, an interactive 3D workspace, a developer DNA helix, a project universe, a digital museum and more.",
  alternates: { canonical: "/experiences" },
};

export default function ExperiencesPage() {
  return <ExperienceHub />;
}
