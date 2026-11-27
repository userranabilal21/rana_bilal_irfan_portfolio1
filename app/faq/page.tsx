import type { Metadata } from "next";
import { Faq } from "@/components/sections/Faq";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Honest answers about Rana Bilal Irfan, the technology stack, FinScope, ConnectNova, React and Next.js work, 3D websites, AI interests and how to get in touch.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <div className="pt-10 sm:pt-14">
      <Faq />
    </div>
  );
}
