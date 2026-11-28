"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Copy,
  CornerDownLeft,
  FileText,
  Home,
  Search,
  Sparkles,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { personal } from "@/data/personal";
import { projects } from "@/data/projects";
import { navLinks } from "@/data/social";
import { EASE } from "@/lib/constants";
import { cn } from "@/lib/utils";

type PaletteItem = {
  id: string;
  label: string;
  hint: string;
  icon: LucideIcon;
  href?: string;
  run?: () => void | Promise<void>;
  /** Extra search terms that are not shown in the row (category, stack). */
  keywords?: string;
};

const routeIcons: Record<string, LucideIcon> = {
  about: Home,
  skills: Search,
  projects: ArrowUpRight,
  experience: ArrowUpRight,
  services: ArrowUpRight,
  achievements: ArrowUpRight,
  faq: ArrowUpRight,
  blog: FileText,
  contact: ArrowUpRight,
};

/**
 * ⌘K / Ctrl-K command palette.
 *
 * Navigation only: every entry is a real route, plus copy-email and a jump to
 * the terminal. Escape closes, arrows move, Enter runs.
 */
export function CommandPalette() {
  const router = useRouter();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);

  const items = useMemo<PaletteItem[]>(() => {
    const routes: PaletteItem[] = [
      ...navLinks.map((link) => ({
        id: link.id,
        label: link.label,
        hint: link.href,
        icon: routeIcons[link.id] ?? ArrowUpRight,
        href: link.href,
      })),
      {
        id: "home",
        label: "Home",
        hint: "/",
        icon: Home,
        href: "/",
      },
      {
        id: "resume",
        label: "Resume",
        hint: "/resume",
        icon: FileText,
        href: "/resume",
      },
      {
        id: "experiences",
        label: "Interactive experiences",
        hint: "/experiences",
        icon: Sparkles,
        href: "/experiences",
      },
      {
        id: "terminal",
        label: "Interactive terminal",
        hint: "/about#terminal",
        icon: Terminal,
        href: "/about#terminal",
      },
      // Every project case study is a real route; the keywords come from the
      // project's own category and stack, so nothing is invented here.
      ...projects.map((project) => ({
        id: `project-${project.slug}`,
        label: project.name,
        hint: `/projects/${project.slug}`,
        icon: ArrowUpRight,
        href: `/projects/${project.slug}`,
        keywords: [
          project.category,
          project.description,
          ...project.tech,
          "project",
          "case study",
        ].join(" "),
      })),
    ];

    if (personal.email) {
      routes.push({
        id: "copy-email",
        label: "Copy email address",
        hint: personal.email,
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(personal.email as string);
            toast.success("Email copied", { description: personal.email ?? "" });
          } catch {
            toast.error("Could not copy the email address.");
          }
        },
      });
    }

    return routes;
  }, []);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return items;
    return items.filter((item) =>
      `${item.label} ${item.hint} ${item.keywords ?? ""}`
        .toLowerCase()
        .includes(term),
    );
  }, [items, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const openPalette = useCallback(() => {
    restoreFocus.current = document.activeElement as HTMLElement | null;
    setOpen(true);
    setQuery("");
    setActive(0);
  }, []);

  const toggle = useCallback(() => {
    if (open) close();
    else openPalette();
  }, [close, open, openPalette]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const isShortcut =
        (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (isShortcut) {
        event.preventDefault();
        toggle();
        return;
      }
      if (event.key === "Escape") close();
    };

    const onOpenEvent = () => openPalette();

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("palette:open", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("palette:open", onOpenEvent);
    };
  }, [close, openPalette, toggle]);

  useEffect(() => {
    if (!open) {
      // Restore on the next tick after the closing keystroke: focusing the
      // trigger synchronously lets the same Enter keyup activate it again.
      const restore = window.setTimeout(() => restoreFocus.current?.focus?.(), 150);
      return () => window.clearTimeout(restore);
    }

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);

    return () => {
      document.body.style.overflow = previous;
      window.clearTimeout(timer);
    };
  }, [open]);

  const run = useCallback(
    (item: PaletteItem | undefined) => {
      if (!item) return;
      close();
      if (item.href) {
        router.push(item.href);
        return;
      }
      void item.run?.();
    },
    [close, router],
  );

  // The palette is the only thing on screen while open, so Tab must not walk
  // into the page behind it.
  const trapTab = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
      "input, button:not([disabled])",
    );
    if (!focusable?.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => (results.length === 0 ? 0 : (index + 1) % results.length));
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) =>
        results.length === 0 ? 0 : (index - 1 + results.length) % results.length,
      );
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      run(results[active]);
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="palette"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={reduced ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[90] flex justify-center bg-ink/70 px-4 pt-[10vh] backdrop-blur-sm sm:pt-[14vh]"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <motion.div
            ref={panelRef}
            onKeyDown={trapTab}
            initial={reduced ? undefined : { opacity: 0, y: -12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="h-fit w-full max-w-xl overflow-hidden rounded-[1.2rem] border border-white/12 bg-ink-soft/95 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.95)]"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <Search className="size-4 shrink-0 text-ash" strokeWidth={1.8} />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActive(0);
                }}
                onKeyDown={onInputKeyDown}
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-results"
                aria-activedescendant={
                  results[active] ? `palette-item-${results[active].id}` : undefined
                }
                aria-label="Search pages"
                placeholder="Jump to a page, project or action…"
                className="min-w-0 flex-1 bg-transparent text-[14px] text-bone placeholder:text-ash/50 focus:outline-none"
                autoComplete="off"
                spellCheck={false}
              />
              <kbd className="hidden rounded border border-white/12 px-1.5 py-0.5 font-mono text-[9.5px] text-ash sm:block">
                ESC
              </kbd>
            </div>

            <ul
              id="palette-results"
              role="listbox"
              aria-label="Command results"
              className="max-h-[min(56vh,24rem)] overflow-y-auto p-2"
            >
              {results.length === 0 ? (
                <li className="px-3 py-6 text-center text-[12.5px] text-ash">
                  Nothing matches “{query}”.
                </li>
              ) : (
                results.map((item, index) => {
                  const Icon = item.icon;
                  const selected = index === active;
                  return (
                    <li key={item.id} role="option" aria-selected={selected}>
                      <button
                        id={`palette-item-${item.id}`}
                        type="button"
                        onMouseEnter={() => setActive(index)}
                        onClick={() => run(item)}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                          selected ? "bg-white/[0.07] text-bone" : "text-bone/75",
                        )}
                      >
                        <span
                          className={cn(
                            "grid size-7 shrink-0 place-items-center rounded-md border",
                            selected
                              ? "border-lime/40 bg-lime/10 text-lime"
                              : "border-white/10 text-ash",
                          )}
                        >
                          <Icon className="size-3.5" strokeWidth={1.8} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13px]">{item.label}</span>
                          <span className="block truncate font-mono text-[10px] text-ash/70">
                            {item.hint}
                          </span>
                        </span>
                        {selected ? (
                          <CornerDownLeft
                            className="size-3.5 shrink-0 text-ash"
                            strokeWidth={1.8}
                          />
                        ) : null}
                      </button>
                    </li>
                  );
                })
              )}
            </ul>

            <div className="flex items-center justify-between border-t border-white/10 px-4 py-2.5 text-[10px] text-ash/70">
              <span className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ open</span>
              </span>
              <span className="font-mono">{results.length} results</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
