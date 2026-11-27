"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/constants";
import { cn } from "@/lib/utils";

type TextRevealProps = {
  text: string;
  className?: string;
  /** Stagger between words/characters. */
  stagger?: number;
  delay?: number;
  mode?: "words" | "chars";
};

/**
 * Masked word/character reveal. Words are kept intact (never broken across
 * lines) and the whole thing collapses to a plain fade for reduced motion.
 */
export function TextReveal({
  text,
  className,
  stagger = 0.045,
  delay = 0,
  mode = "words",
}: TextRevealProps) {
  const reduced = useReducedMotion();
  const words = text.split(" ");

  return (
    <motion.span
      className={cn("inline-block", className)}
      initial={reduced ? undefined : "hidden"}
      whileInView={reduced ? undefined : "show"}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, wordIndex) => (
        <span
          key={`${word}-${wordIndex}`}
          className="inline-block whitespace-nowrap"
          aria-hidden="true"
        >
          {(mode === "chars" ? Array.from(word) : [word]).map((token, i) => (
            <span
              key={`${token}-${i}`}
              className="inline-block overflow-hidden align-bottom"
            >
              <motion.span
                className="inline-block"
                variants={{
                  hidden: { y: "115%", opacity: 0 },
                  show: { y: "0%", opacity: 1 },
                }}
                transition={{ duration: 0.75, ease: EASE }}
              >
                {token}
              </motion.span>
            </span>
          ))}
          {wordIndex < words.length - 1 ? (
            <span className="inline-block">&nbsp;</span>
          ) : null}
        </span>
      ))}
    </motion.span>
  );
}
