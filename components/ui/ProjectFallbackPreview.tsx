/**
 * Preview used when a project has no screenshot yet. Instead of an unrelated
 * stock photo it renders a small A4 document study built from CSS — honest
 * about being a layout preview, and useful for the print-based tool.
 */
export function ProjectFallbackPreview({ name }: { name: string }) {
  return (
    <div
      className="absolute inset-0 grid place-items-center overflow-hidden bg-[radial-gradient(120%_100%_at_50%_0%,rgba(197,255,69,0.10),transparent_65%)]"
      aria-hidden="true"
    >
      <div className="grid-backdrop absolute inset-0 opacity-40" />

      <div className="relative w-[54%] max-w-[15rem] rotate-[-2.5deg] rounded-[3px] bg-[#f2efe4] px-4 py-5 text-[#1b1d19] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.85)] transition-transform duration-700 group-hover:rotate-0 group-hover:scale-[1.03]">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[5.5px] tracking-[0.2em] text-[#6a7062] uppercase">
              Tax year
            </p>
            <p className="mt-0.5 font-display text-[11px] leading-none">
              2025–26
            </p>
          </div>
          <span className="grid size-5 place-items-center rounded-full bg-[#c5ff45] text-[6px] font-semibold text-[#10110f]">
            A4
          </span>
        </div>

        <div className="mt-4 space-y-2">
          {[
            ["Client name", "wide"],
            ["Address", "wide"],
            ["Mobile", "narrow"],
          ].map(([label, width]) => (
            <div key={label}>
              <p className="text-[5px] tracking-[0.16em] text-[#808676] uppercase">
                {label}
              </p>
              <span
                className="mt-1 block h-[3px] rounded-full bg-[#c3c7ba]"
                style={{ width: width === "wide" ? "88%" : "48%" }}
              />
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-end justify-between border-t border-[#c9cdc0] pt-2">
          <span className="text-[4.5px] tracking-[0.14em] text-[#808676] uppercase">
            Signature
          </span>
          <span className="text-[4.5px] tracking-[0.14em] text-[#808676] uppercase">
            {name.split(" ")[0]}
          </span>
        </div>
      </div>

      <span className="absolute bottom-4 left-4 rounded-full border border-white/12 bg-ink/70 px-2.5 py-1 text-[9px] tracking-[0.16em] text-bone/60 uppercase backdrop-blur">
        A4 layout preview
      </span>
    </div>
  );
}
