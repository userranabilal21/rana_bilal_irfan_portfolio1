import type { Metadata } from "next";
import { Skills } from "@/components/sections/Skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "The complete technology stack: React, Next.js, TypeScript, Node.js, Express, MongoDB, PostgreSQL, Figma, Three.js and the rest of the toolkit, with what each one is used for.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return (
    <div className="pt-10 sm:pt-14">
      <Skills headingAs="h1" />
    </div>
  );
}
