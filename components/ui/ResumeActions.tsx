"use client";

import { Download, Printer } from "lucide-react";

type ResumeActionsProps = {
  /** Real PDF path, or null while no verified CV file exists. */
  downloadUrl: string | null;
};

/**
 * Download is disabled until a verified PDF is supplied, so the site never
 * hands out an empty or invented CV. Printing always works: the resume page is
 * designed to print to A4.
 */
export function ResumeActions({ downloadUrl }: ResumeActionsProps) {
  return (
    <div className="flex flex-col gap-3 print:hidden">
      <div className="flex flex-wrap items-center gap-2.5">
        {downloadUrl ? (
          <a
            href={downloadUrl}
            download
            className="group inline-flex h-11 items-center gap-2 rounded-full bg-lime px-5 text-[13.5px] font-medium text-ink transition-colors hover:bg-[#d4ff70]"
          >
            <Download className="size-4" strokeWidth={2} />
            Download CV
          </a>
        ) : (
          <>
            <button
              type="button"
              disabled
              aria-describedby="resume-download-note"
              className="inline-flex h-11 cursor-not-allowed items-center gap-2 rounded-full bg-white/10 px-5 text-[13.5px] font-medium text-ash/60"
            >
              <Download className="size-4" strokeWidth={2} />
              Download CV
            </button>
            <span className="rounded-full border border-dashed border-white/15 px-2.5 py-1 text-[9.5px] tracking-[0.14em] text-ash uppercase">
              Awaiting PDF
            </span>
          </>
        )}

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-[13px] text-bone transition-colors hover:border-lime/40 hover:bg-white/[0.04]"
        >
          <Printer className="size-4" strokeWidth={1.8} />
          Print / Save as PDF
        </button>
      </div>

      {downloadUrl ? (
        <p id="resume-download-note" className="text-[11.5px] text-ash/70">
          The PDF is the same information as this page.
        </p>
      ) : (
        <p id="resume-download-note" className="max-w-md text-[11.5px] leading-relaxed text-ash/70">
          No verified CV file has been supplied yet, so the download stays
          disabled. Print this page to produce a clean A4 PDF, or add the real
          file at{" "}
          <code className="text-bone/70">public/resume/resume.pdf</code> and set{" "}
          <code className="text-bone/70">resumePath</code> in{" "}
          <code className="text-bone/70">data/profile.ts</code>.
        </p>
      )}
    </div>
  );
}
