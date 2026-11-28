"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Menu, Search, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { Logomark } from "@/components/ui/Logomark";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { personal } from "@/data/personal";
import { navLinks, socials, utilityLinks } from "@/data/social";
import { EASE } from "@/lib/constants";
import { cn } from "@/lib/utils";

/**
 * Navbar: every item is a real route. The active page is derived from the
 * pathname, so the indicator stays correct on nested routes too.
 */
export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isActive = useCallback(
    (href: string) => pathname === href || pathname.startsWith(`${href}/`),
    [pathname],
  );

  const goTop = useCallback(() => {
    if (pathname === "/") {
      scrollTo(0);
      return;
    }
    window.scrollTo({ top: 0 });
  }, [pathname, scrollTo]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 sm:px-6 sm:pt-5">
        <nav
          className={cn(
            "flex w-full max-w-[86rem] items-center justify-between gap-3 rounded-full border px-3 py-2.5 transition-all duration-500 sm:px-4",
            scrolled
              ? "border-white/12 bg-ink/75 shadow-[0_18px_50px_-28px_rgba(0,0,0,0.9)] backdrop-blur-xl"
              : "border-white/8 bg-ink/25 backdrop-blur-md",
          )}
          aria-label="Primary"
        >
          <Link
            href="/"
            onClick={goTop}
            className="group flex shrink-0 items-center gap-2.5"
            aria-label={`${personal.name} — home`}
          >
            <Logomark
              size={36}
              className="transition-transform duration-500 group-hover:-rotate-6"
            />
            <span className="hidden text-[13.5px] font-medium tracking-[-0.01em] text-bone sm:block">
              {personal.name}
            </span>
          </Link>

          <div className="hidden items-center gap-0.5 rounded-full border border-white/8 bg-white/[0.03] p-1 xl:flex">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.id}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-2 py-1.5 text-[11px] whitespace-nowrap transition-colors duration-300 2xl:px-2.5 2xl:text-[11.5px]",
                    active ? "text-ink" : "text-ash hover:text-bone",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-lime"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("palette:open"))}
              aria-label="Open command palette"
              aria-keyshortcuts="Control+K Meta+K"
              className="hidden items-center gap-2 rounded-full border border-white/12 px-3 py-2 text-ash transition-colors hover:border-lime/40 hover:text-bone md:inline-flex"
            >
              <Search className="size-3.5" strokeWidth={1.8} />
              <kbd className="font-mono text-[10px] tracking-[0.06em]">
                <span className="hidden xl:inline">Ctrl</span>K
              </kbd>
            </button>

            <Link
              href={personal.resumePath ?? "/resume"}
              {...(personal.resumePath ? { download: true } : {})}
              className="hidden items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[12.5px] text-bone transition-colors duration-300 hover:border-lime/50 hover:bg-white/[0.05] sm:inline-flex"
            >
              <Download className="size-3.5" strokeWidth={1.8} />
              Resume
            </Link>

            <Link
              href="/contact"
              className="hidden items-center gap-1.5 rounded-full bg-bone px-4 py-2 text-[12.5px] font-medium text-ink transition-colors duration-300 hover:bg-lime xl:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight className="size-3.5" strokeWidth={2} />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid size-9 place-items-center rounded-full border border-white/15 text-bone transition-colors hover:border-lime/50 xl:hidden"
            >
              {menuOpen ? (
                <X className="size-4" strokeWidth={1.8} />
              ) : (
                <Menu className="size-4" strokeWidth={1.8} />
              )}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-ink/97 px-6 pt-28 pb-10 backdrop-blur-2xl xl:hidden"
          >
            <div className="grid-backdrop absolute inset-0 opacity-50" aria-hidden="true" />

            <nav className="relative flex flex-col" aria-label="Mobile">
              {navLinks.map((link, index) => {
                const active = isActive(link.href);
                return (
                  <motion.div
                    key={link.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.045 * index + 0.05,
                      duration: 0.5,
                      ease: EASE,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="group flex items-baseline justify-between border-b border-white/10 py-3.5"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[10px] text-lime">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "font-display text-[1.85rem] leading-none tracking-[-0.03em]",
                            active ? "text-lime" : "text-bone",
                          )}
                        >
                          {link.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="size-4 text-ash transition-colors group-hover:text-lime"
                        strokeWidth={1.6}
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="relative mt-auto flex flex-col gap-5 pt-8">
              <div className="flex flex-wrap gap-2">
                {utilityLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-[12.5px] text-bone"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/resume"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-lime px-4 text-[12.5px] font-medium text-ink"
                >
                  <Download className="size-3.5" strokeWidth={2} />
                  Resume
                </Link>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-[11px] tracking-[0.2em] text-ash uppercase">
                  Elsewhere
                </span>
                <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.icon === "mail" ? undefined : "_blank"}
                      rel={
                        social.icon === "mail"
                          ? undefined
                          : "noreferrer noopener"
                      }
                      className="text-[13px] text-bone/80 transition-colors hover:text-lime"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
