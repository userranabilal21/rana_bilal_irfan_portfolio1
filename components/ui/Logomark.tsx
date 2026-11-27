import { cn } from "@/lib/utils";

/**
 * RB monogram.
 *
 * Geometric letter construction rather than a text glyph: the R and B share one
 * cap height and baseline, are drawn from a fixed stroke weight, and sit on a
 * deep-black tile with a lime gradient, a soft interior light and a faint
 * offset "depth" pass. Used identically in the navbar, footer, preloader and
 * favicon so the brand reads the same everywhere.
 */
type LogomarkProps = {
  size?: number;
  className?: string;
  /** Accessible label. Omit when the mark sits next to visible text. */
  title?: string;
};

const LETTERS = [
  "M14 46 V16 H23.5 A7.5 7.5 0 0 1 23.5 31 H14",
  "M24 30 L31 46",
  "M36 46 V16 H43.5 A6.5 6.5 0 0 1 43.5 29 H36",
  "M36 29 H45 A8.5 8.5 0 0 1 45 46 H36",
] as const;

export function Logomark({ size = 36, className, title }: LogomarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={cn("block shrink-0", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}

      <defs>
        <linearGradient id="rb-tile" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1C1F1A" />
          <stop offset="58%" stopColor="#0C0D0B" />
          <stop offset="100%" stopColor="#080907" />
        </linearGradient>
        <radialGradient id="rb-sheen" cx="50%" cy="34%" r="62%">
          <stop offset="0%" stopColor="#C5FF45" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#C5FF45" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rb-lime" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E8FFB0" />
          <stop offset="46%" stopColor="#C5FF45" />
          <stop offset="100%" stopColor="#93DA22" />
        </linearGradient>
      </defs>

      <rect
        x="0.75"
        y="0.75"
        width="62.5"
        height="62.5"
        rx="16"
        fill="url(#rb-tile)"
        stroke="#C5FF45"
        strokeOpacity="0.2"
        strokeWidth="1.5"
      />
      <rect
        x="0.75"
        y="0.75"
        width="62.5"
        height="62.5"
        rx="16"
        fill="url(#rb-sheen)"
      />

      <path
        d="M11.5 16 V11.5 H16"
        fill="none"
        stroke="#C5FF45"
        strokeOpacity="0.5"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M52.5 48 V52.5 H48"
        fill="none"
        stroke="#C5FF45"
        strokeOpacity="0.5"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      <g transform="translate(-1.6 0)">
        {/* Dimensional offset — reads as a slight extrusion, not a second letter. */}
        <g
          transform="translate(1.2 1.2)"
          fill="none"
          stroke="#C5FF45"
          strokeOpacity="0.22"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {LETTERS.map((d) => (
            <path key={`depth-${d}`} d={d} />
          ))}
        </g>

        <g
          fill="none"
          stroke="url(#rb-lime)"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {LETTERS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </g>
    </svg>
  );
}
