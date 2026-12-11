import { cn } from "@/lib/utils";
import { WauKiteShape } from "./WauKite";

/** Original Rantau UK mark: wau bulan silhouette with a bunga raya centre. */
export function RantauLogo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg aria-hidden="true" viewBox="-80 -80 160 160" className="size-11 shrink-0">
        <circle r="76" fill="#F9C535" />
        <circle r="68" fill="none" stroke="#334854" strokeWidth="3" strokeDasharray="6 5" />
        <g transform="translate(0 6) scale(0.9)">
          <WauKiteShape body="#334854" trim="#F9C535" />
        </g>
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-xl font-bold tracking-wide",
            inverted ? "text-white" : "text-ink"
          )}
        >
          RANTAU UK
        </span>
        <span
          className={cn(
            "mt-1 text-[0.6rem] font-semibold tracking-[0.16em]",
            inverted ? "text-gold" : "text-ink-muted"
          )}
        >
          MALAYSIAN DIASPORA NETWORK
        </span>
      </span>
    </span>
  );
}
