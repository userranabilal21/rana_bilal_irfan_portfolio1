"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE } from "@/lib/constants";
import { cn } from "@/lib/utils";

const motionTags = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
  section: motion.section,
};

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Vertical travel in pixels. */
  distance?: number;
  once?: boolean;
  as?: "div" | "li" | "article" | "section";
};

export function ScrollReveal({
  children,
  className,
  delay = 0,
  distance = 26,
  once = true,
  as = "div",
}: ScrollRevealProps) {
  const reduced = useReducedMotion();
  const MotionTag = motionTags[as];

  return (
    <MotionTag
      className={cn(className)}
      initial={reduced ? undefined : { opacity: 0, y: distance }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once, margin: "-70px 0px -70px 0px" }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  );
}
