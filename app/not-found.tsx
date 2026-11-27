import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { personal } from "@/data/personal";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="grid-backdrop absolute inset-0 opacity-60" aria-hidden="true" />
      <p className="relative font-mono text-[11px] tracking-[0.3em] text-lime uppercase">
        Error 404
      </p>
      <h1 className="relative mt-5 text-[clamp(3rem,12vw,8rem)] leading-[0.9] tracking-[-0.05em]">
        Off the grid.
      </h1>
      <p className="relative mt-5 max-w-sm text-[14px] leading-relaxed text-ash">
        This page doesn&apos;t exist — but the rest of the portfolio does.
      </p>
      <Link
        href="/"
        className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-[13.5px] font-medium text-ink transition-colors hover:bg-[#d4ff70]"
      >
        <ArrowLeft className="size-4" strokeWidth={2} />
        Back to {personal.name}
      </Link>
    </div>
  );
}
