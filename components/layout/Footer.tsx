"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { FooterType } from "@/components/ui/FooterType";
import { Logomark } from "@/components/ui/Logomark";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { personal } from "@/data/personal";
import { navLinks, utilityLinks } from "@/data/social";
import { shell } from "@/lib/constants";
import { cn } from "@/lib/utils";

/**
 * Footer = closing CTA + copyright + navigation + the interactive wordmark.
 * The copyright lives inside the CTA block so it is never duplicated, and the
 * oversized FULL STACK DEVELOPER type stays at the very bottom of the page.
 */
export function Footer() {
  const { scrollTo } = useSmoothScroll();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-soft/40">
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(197,255,69,0.09),transparent_65%)]"
        aria-hidden="true"
      />

      <div className={cn(shell, "relative")}>
        <div className="py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[1.14fr_0.86fr] lg:items-end lg:gap-16">
            <div>
              <div className="flex items-center gap-3 text-[11px] tracking-[0.26em] text-ash uppercase">
                <span className="h-px w-8 bg-lime" aria-hidden="true" />
                Let&apos;s make something
              </div>
              <h2 className="mt-5 font-display text-[clamp(2.3rem,6vw,4.7rem)] leading-[0.94] font-bold tracking-[-0.045em] uppercase">
                Let&apos;s make something{" "}
                <span className="text-gradient">great together.</span>
              </h2>
              <p className="mt-6 max-w-md text-[13.5px] leading-relaxed text-ash">
                Open to internships, freelance work and collaborations on
                full-stack, AI and creative web projects. I reply to every
                genuine message.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              {personal.email ? (
                <a
                  href={`mailto:${personal.email}`}
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-lime px-5 text-[14px] font-medium text-ink transition-colors hover:bg-[#d4ff70]"
                >
                  <Mail className="size-4" strokeWidth={1.9} />
                  {personal.email}
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </a>
              ) : (
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-lime px-5 text-[14px] font-medium text-ink"
                >
                  Start a conversation
                  <ArrowUpRight className="size-4" strokeWidth={2} />
                </Link>
              )}

              <Link
                href="/contact"
                className="group inline-flex items-center gap-1.5 text-[12.5px] text-ash transition-colors hover:text-bone"
              >
                Or use the contact form
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.8}
                />
              </Link>

              <SocialLinks
                variant="labelled"
                className="mt-1 flex-wrap lg:justify-end"
              />
            </div>
          </div>

          {/* Copyright — integrated here, never repeated lower down. */}
          <div className="mt-12 flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3.5">
              <Logomark size={40} />
              <div>
                <p className="text-[13px] font-medium text-bone">
                  {personal.name}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-ash">
                  {personal.role}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <p className="text-[11.5px] text-ash">
                © {year} {personal.name}. All Rights Reserved.
              </p>
              <p className="hidden text-[11px] text-ash/60 md:block">
                Built with Next.js, Three.js &amp; Framer Motion
              </p>
              <button
                type="button"
                onClick={() => scrollTo(0)}
                aria-label="Back to top"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 text-[11px] text-ash transition-colors hover:border-lime/40 hover:text-bone"
              >
                Top
                <ArrowUp className="size-3" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>

        {/* Navigation — every item is a working route. */}
        <div className="flex flex-col gap-5 border-t border-white/10 py-8 sm:flex-row sm:items-center sm:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-[12.5px] text-bone/70 transition-colors hover:text-lime"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {utilityLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[12.5px] text-bone/70 transition-colors hover:text-lime"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <p className="font-mono text-[10px] tracking-[0.2em] text-ash/60 uppercase">
            {personal.availability.label}
          </p>
        </div>
      </div>

      <FooterType />
    </footer>
  );
}
