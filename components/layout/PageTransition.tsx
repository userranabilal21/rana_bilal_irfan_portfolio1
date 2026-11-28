"use client";

import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import { useState, type ReactNode } from "react";

/**
 * Page-level entrance for the App Router.
 *
 * Deliberately opacity-only: a transform here would become the containing block
 * for ScrollTrigger's pinned stage and break the project showcase.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  // The fade is a navigation cue, not a first-paint one: fading the page in on
  // load kept the whole hero transparent for ~0.5s and stopped the browser from
  // painting the LCP candidate at all. It now runs only for in-app navigation.
  const [landingPath] = useState(pathname);

  return (
    <main
      id="main"
      key={pathname}
      className={reduced || pathname === landingPath ? undefined : "page-enter"}
    >
      {children}
    </main>
  );
}
