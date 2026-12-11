import { cn } from "@/lib/utils";
import { WauKiteShape } from "./WauKite";

/** Original Rantau UK mark: wau bulan silhouette with a bunga raya centre. */
export function RantauLogo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg aria-hidden="true" viewBox="-80 -80 160 160" className="size-11 shrink-0">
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
