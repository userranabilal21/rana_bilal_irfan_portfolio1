import type { Metadata } from "next";
import { Connect } from "@/components/sections/Connect";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Email, phone, GitHub, LinkedIn and the contact form — ways to reach Rana Bilal Irfan.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="pt-10 sm:pt-14">
      <Connect />
      <Contact headingAs="h1" />
    </div>
  );
}
