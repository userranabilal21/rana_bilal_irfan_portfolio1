"use client";

import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useNearViewport } from "@/hooks/useNearViewport";

/**
 * Massive footer wordmark with magnetic, per-letter magnification.
 *
 * Every letter is animated through its own GSAP quickTo setter, so the pointer
 * handler never triggers a React render. Centres are measured once in page
 * coordinates (scroll-invariant) and re-measured on resize / font load.
 *
 * Touch devices get a slow automatic sweep instead of hover, and reduced-motion
 * visitors get the type completely static.
 */

/** Letter indices are computed once so every span has a unique slot. */
const LINES = (() => {
  let cursor = 0;
  return [["FULL", "STACK"], ["DEVELOPER"]].map((words) => ({
    start: cursor,
    words: words.map((text) => {
      const word = { text, start: cursor };
      cursor += text.length;
      return word;
    }),
  }));
})();

const LETTER_COUNT = LINES.reduce(
  (total, line) =>
    total + line.words.reduce((count, word) => count + word.text.length, 0),
  0,
);

export function FooterType() {
  const rootRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const coarse = useMediaQuery("(hover: none)");
  const near = useNearViewport(rootRef, "500px");

  useEffect(() => {
    if (!near) return;
    const root = rootRef.current;
    if (!root) return;

    const letters = lettersRef.current.filter(
      (el): el is HTMLSpanElement => el !== null,
    );
    if (letters.length !== LETTER_COUNT) return;

    if (reduced) {
      letters.forEach((letter) => letter.classList.remove("is-active"));
      return;
    }

    // The wordmark only animates once the footer is nearly visible, and GSAP is
    // imported at that point instead of shipping in the first-load bundle.
    let cancelled = false;
    let teardown: (() => void) | undefined;

    void (async () => {
      const { gsap } = await import("gsap");
      if (cancelled) return;

    const centers = letters.map(() => ({ x: 0, y: 0 }));
    let radius = 180;
    let originX = 0;
    let originY = 0;
    let width = 0;
    let height = 0;
    let active = -1;

    const setScale = letters.map((letter) =>
      gsap.quickTo(letter, "scale", { duration: 0.55, ease: "power3.out" }),
    );
    const setX = letters.map((letter) =>
      gsap.quickTo(letter, "x", { duration: 0.55, ease: "power3.out" }),
    );
    const setY = letters.map((letter) =>
      gsap.quickTo(letter, "y", { duration: 0.55, ease: "power3.out" }),
    );

    gsap.set(letters, { transformOrigin: "50% 88%", force3D: true });

    const measure = () => {
      const rect = root.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      originX = rect.left + window.scrollX;
      originY = rect.top + window.scrollY;
      radius = Math.max(140, rect.width * 0.145);

      letters.forEach((letter, index) => {
        centers[index] = {
          x: originX + letter.offsetLeft + letter.offsetWidth / 2,
          y: originY + letter.offsetTop + letter.offsetHeight / 2,
        };
      });
    };

    const apply = (pageX: number, pageY: number) => {
      let next = -1;
      let strongest = 0;

      for (let index = 0; index < letters.length; index += 1) {
        const center = centers[index];
        const dx = pageX - center.x;
        // Vertical distance counts more, so influence spreads along the line.
        const dy = (pageY - center.y) * 1.5;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const falloff = Math.max(0, 1 - distance / radius);
        const influence = falloff * falloff;

        if (influence > strongest) {
          strongest = influence;
          next = index;
        }

        setScale[index](1 + influence * 0.52);
        setY[index](influence * -12);
        setX[index](dx * 0.03 * influence);
      }

      if (next !== active) {
        if (active >= 0) letters[active].classList.remove("is-active");
        if (next >= 0 && strongest > 0.035) {
          letters[next].classList.add("is-active");
        }
        active = next;
      }
    };

    const rest = () => {
      setScale.forEach((set) => set(1));
      setX.forEach((set) => set(0));
      setY.forEach((set) => set(0));
      if (active >= 0) letters[active].classList.remove("is-active");
      active = -1;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      apply(event.pageX, event.pageY);
    };

    const onPointerLeave = () => rest();

    root.addEventListener("pointermove", onPointerMove, { passive: true });
    root.addEventListener("pointerleave", onPointerLeave);

    let sweep: (() => void) | null = null;
    if (coarse) {
      // No hover: a slow light sweep keeps the type alive without any input.
      sweep = () => {
        const time = gsap.ticker.time;
        const pageX = originX + (0.5 + 0.5 * Math.sin(time * 0.55)) * width;
        const pageY = originY + height * (0.62 + 0.16 * Math.sin(time * 0.9));
        apply(pageX, pageY);
      };
      gsap.ticker.add(sweep);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(root);
    measure();
    window.addEventListener("resize", measure);

    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(measure).catch(() => {});
    }

      teardown = () => {
        root.removeEventListener("pointermove", onPointerMove);
        root.removeEventListener("pointerleave", onPointerLeave);
        window.removeEventListener("resize", measure);
        observer.disconnect();
        if (sweep) gsap.ticker.remove(sweep);
        gsap.killTweensOf(letters);
        letters.forEach((letter) => letter.classList.remove("is-active"));
        gsap.set(letters, { clearProps: "transform,transformOrigin" });
      };
    })();

    return () => {
      cancelled = true;
      teardown?.();
    };
  }, [coarse, near, reduced]);

  return (
    <div ref={rootRef} className="relative border-t border-white/10">
      <span
        aria-hidden="true"
        className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-lime/70 via-lime/10 to-transparent"
      />
      <div className="relative w-full px-3 pt-9 pb-3 sm:px-6 sm:pb-5 lg:px-10">
        <div
          role="img"
          aria-label="Full stack developer"
          className="flex w-full flex-col font-display text-[clamp(2.85rem,13.2vw,13.5rem)] leading-[0.82] font-bold tracking-[-0.045em] text-bone uppercase select-none"
        >
          {LINES.map((line) => (
            <div
              key={line.start}
              className="flex w-full items-baseline justify-between"
            >
              {line.words.map((word) => (
                <span
                  key={word.text}
                  className={
                    line.words.length === 1
                      ? "flex w-full items-baseline justify-between"
                      : "flex items-baseline"
                  }
                >
                  {word.text.split("").map((character, index) => {
                    const id = word.start + index;
                    return (
                      <span
                        key={`${word.text}-${index}`}
                        ref={(el) => {
                          lettersRef.current[id] = el;
                        }}
                        className="footer-letter"
                        aria-hidden="true"
                      >
                        {character}
                      </span>
                    );
                  })}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
