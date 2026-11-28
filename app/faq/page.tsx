import type { Metadata } from "next";
import { Faq } from "@/components/sections/Faq";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers about Rana Bilal Irfan's background, technology stack, twelve live projects, 3D work and how to get in touch.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <div className="pt-10 sm:pt-14">
      <Faq headingAs="h1" />
    </div>
  );
}
