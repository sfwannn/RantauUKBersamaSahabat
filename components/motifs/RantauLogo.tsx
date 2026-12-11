import { cn } from "@/lib/utils";
import { WauKiteShape } from "./WauKite";

/** Original Rantau UK mark: wau bulan silhouette with a bunga raya centre. */
/** `compact` drops the tagline on phones, where the header has no room for it. */
export function RantauLogo({ className, inverted = false, compact = false }: { className?: string; inverted?: boolean; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-3", compact && "max-sm:gap-2", className)}>
      <svg aria-hidden="true" viewBox="-80 -80 160 160" className={cn("size-11 shrink-0", compact && "max-sm:size-9")}>
        <path d="M0-78L78 0L0 78L-78 0Z" fill="#334854" />
        <path d="M0-70L70 0L0 70L-70 0Z" fill="#F9C535" />
        <path d="M0-60L60 0L0 60L-60 0Z" fill="none" stroke="#334854" strokeWidth="2.5" />
        {[[0, -70], [70, 0], [0, 70], [-70, 0]].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="5" fill="#E04462" />
        ))}
        <g transform="translate(0 6) scale(0.72)">
          <WauKiteShape body="#334854" trim="#F9C535" />
        </g>
      </svg>
      {/* under 360px the header has room only for the mark next to both buttons */}
      <span className={cn("flex flex-col leading-none", compact && "max-[359px]:hidden")}>
        <span
          className={cn(
            "font-display text-xl font-bold tracking-wide whitespace-nowrap",
            compact && "max-sm:text-lg max-sm:tracking-normal",
            inverted ? "text-white" : "text-ink"
          )}
        >
          RANTAU UK
        </span>
        <span
          className={cn(
            "mt-1 text-[0.6rem] font-semibold tracking-[0.16em]",
            compact && "max-sm:hidden",
            inverted ? "text-gold" : "text-ink-muted"
          )}
        >
          MALAYSIAN DIASPORA NETWORK
        </span>
      </span>
    </span>
  );
}
