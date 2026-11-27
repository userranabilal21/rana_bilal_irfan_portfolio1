import { ArrowUpRight, Mail, type LucideIcon } from "lucide-react";
import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  XIcon,
} from "@/components/ui/BrandIcons";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pendingChannels, socials, type SocialIcon } from "@/data/social";
import { shell, sectionPadding } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { ComponentType, SVGProps } from "react";

type IconComponent = LucideIcon | ComponentType<SVGProps<SVGSVGElement>>;

const icons: Record<SocialIcon, IconComponent> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  x: XIcon,
  mail: Mail,
};

export function Connect() {
  return (
    <section
      id="connect"
      className={cn(
        "relative scroll-mt-24 overflow-hidden border-t border-white/8",
        sectionPadding,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_20%_0%,rgba(197,255,69,0.05),transparent_70%)]"
      />

      <div className={cn(shell, "relative")}>
        <SectionHeading
          index="09"
          eyebrow="Connect"
          title={
            <>
              Find me{" "}
              <span className="text-gradient">elsewhere.</span>
            </>
          }
          description="Social profiles and email. Every link points to a real account."
          action={
            <div className="flex items-center gap-2 rounded-full border border-lime/25 bg-lime/[0.06] px-3.5 py-2 text-[11px] text-lime">
              <span className="relative size-1.5 rounded-full bg-lime status-dot" />
              {socials.length} verified {socials.length === 1 ? "profile" : "profiles"}
            </div>
          }
        />

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {socials.map((social, index) => {
            const Icon = icons[social.icon] ?? Mail;
            const isMail = social.icon === "mail";

            return (
              <ScrollReveal key={social.label} delay={index * 0.05}>
                <a
                  href={social.href}
                  target={isMail ? undefined : "_blank"}
                  rel={isMail ? undefined : "noreferrer noopener"}
                  aria-label={`${social.label} — ${social.handle}${isMail ? "" : " (opens in a new tab)"}`}
                  className="group relative flex h-full items-center justify-between gap-4 overflow-hidden rounded-[1.3rem] border border-white/10 bg-white/[0.02] p-5 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-lime/30 hover:bg-white/[0.045]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -bottom-12 size-32 rounded-full bg-[radial-gradient(circle,rgba(197,255,69,0.12),transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span className="flex min-w-0 items-center gap-3.5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-2xl border border-white/10 bg-ink/60 text-bone transition-colors duration-300 group-hover:border-lime/35 group-hover:text-lime">
                      <Icon className="size-5" strokeWidth={1.6} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[13.5px] text-bone">
                        {social.label}
                      </span>
                      <span className="mt-0.5 block truncate font-mono text-[11px] text-ash">
                        {social.handle}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-ash transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                    strokeWidth={1.8}
                  />
                </a>
              </ScrollReveal>
            );
          })}

          {pendingChannels.map((channel) => {
            const Icon = icons[channel.icon] ?? Mail;

            return (
              <div
                key={channel.label}
                className="flex items-center justify-between gap-4 rounded-[1.3rem] border border-dashed border-white/12 p-5"
              >
                <span className="flex min-w-0 items-center gap-3.5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl border border-white/8 bg-white/[0.02] text-ash/50">
                    <Icon className="size-5" strokeWidth={1.6} />
                  </span>
                  <span>
                    <span className="block text-[13.5px] text-bone/60">
                      {channel.label}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-ash/55">
                      Not published
                    </span>
                  </span>
                </span>
                <span className="rounded-full border border-white/10 px-2.5 py-1 text-[9.5px] tracking-[0.14em] text-ash/60 uppercase">
                  Pending
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
