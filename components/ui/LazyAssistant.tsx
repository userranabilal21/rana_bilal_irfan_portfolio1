"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Assistant = dynamic(() => import("@/components/BilalAIAssistant"), {
  ssr: false,
  loading: () => null,
});

/**
 * The assistant is a floating, below-the-fold-priority widget. Mounting it
 * after the page is interactive keeps its JS out of the initial hydration
 * path without removing the feature.
 */
export function LazyAssistant() {
  const [mount, setMount] = useState(false);

  useEffect(() => {
    const start = () => setMount(true);

    if (document.readyState === "complete") {
      const timer = window.setTimeout(start, 1200);
      return () => window.clearTimeout(timer);
    }

    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  return mount ? <Assistant /> : null;
}
