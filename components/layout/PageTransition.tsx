"use client";

import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Page-level entrance for the App Router.
 *
 * Deliberately opacity-only: a transform here would become the containing block
 * for ScrollTrigger's pinned stage and break the project showcase.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  return (
    <main
      id="main"
      key={pathname}
      className={reduced ? undefined : "page-enter"}
    >
      {children}
    </main>
  );
}
