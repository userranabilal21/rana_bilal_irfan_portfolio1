import type { Metadata } from "next";
import { Services } from "@/components/sections/Services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Frontend development, full-stack web applications, interactive 3D experiences, responsive design and UI/UX implementation, with estimated starting prices in PKR.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="pt-10 sm:pt-14">
      <Services headingAs="h1" />
    </div>
  );
}
