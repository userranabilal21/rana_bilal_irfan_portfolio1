import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Terminal } from "@/components/sections/Terminal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Rana Bilal Irfan's background: FSc Pre-Engineering, Saylani Mass IT full-stack training, development journey and the projects he is building.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <div className="pt-10 sm:pt-14">
        <About headingAs="h1" />
      </div>
      <Terminal />
    </>
  );
}
