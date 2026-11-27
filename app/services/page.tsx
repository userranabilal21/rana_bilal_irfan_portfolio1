import type { Metadata } from "next";
import { Services } from "@/components/sections/Services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Frontend development, full-stack web applications, interactive 3D experiences, responsive design, UI/UX implementation and AI-powered features.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="pt-10 sm:pt-14">
      <Services />
    </div>
  );
}
