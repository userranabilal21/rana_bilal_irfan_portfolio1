import { Mail, type LucideIcon } from "lucide-react";
import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  XIcon,
} from "@/components/ui/BrandIcons";
import { socials } from "@/data/social";
import { cn } from "@/lib/utils";
import type { ComponentType, SVGProps } from "react";

type IconComponent = LucideIcon | ComponentType<SVGProps<SVGSVGElement>>;

const icons: Record<string, IconComponent> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  x: XIcon,
  mail: Mail,
};

type SocialLinksProps = {
  className?: string;
  variant?: "icon" | "labelled";
};

export function SocialLinks({ className, variant = "icon" }: SocialLinksProps) {
  if (socials.length === 0) return null;

  return (
    <ul className={cn("flex items-center gap-2.5", className)}>
      {socials.map((social) => {
        const Icon = icons[social.icon] ?? Mail;
        const isMail = social.icon === "mail";

        return (
          <li key={social.label}>
            <a
              href={social.href}
              target={isMail ? undefined : "_blank"}
              rel={isMail ? undefined : "noreferrer noopener"}
              aria-label={`${social.label} — ${social.handle}`}
              className={cn(
                "group inline-flex items-center gap-2 rounded-full border border-white/10 text-ash transition-colors duration-300 hover:border-lime/40 hover:text-bone",
                variant === "icon" ? "size-10 justify-center" : "h-10 px-4",
              )}
            >
              <Icon
                className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
                strokeWidth={1.6}
              />
              {variant === "labelled" ? (
                <span className="text-[13px]">{social.label}</span>
              ) : null}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
