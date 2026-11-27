import type { Metadata } from "next";
import { Connect } from "@/components/sections/Connect";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Email, GitHub, X, Instagram, Facebook and the contact form — every route to reach Rana Bilal Irfan, with validated server-side handling.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="pt-10 sm:pt-14">
      <Connect />
      <Contact />
    </div>
  );
}
