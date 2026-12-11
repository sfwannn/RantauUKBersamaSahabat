import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Section marker: a woven lozenge holding the section number, an italic label and a trailing gold thread. */
export function SectionHeading({
  n,
  label,
  id,
  children,
  dark = false,
  className,
  titleClassName,
}: {
  n: string;
  label: string;
  id: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div className={className} data-reveal="heading">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="sh-lozenge relative grid size-10 shrink-0 place-items-center">
          <span
            className={cn(
              "absolute inset-[5px] rotate-45 rounded-[2px] shadow-[inset_0_0_0_2px_var(--sq),inset_0_0_0_3.5px_var(--accent-gold)]",
              dark ? "bg-crimson [--sq:var(--accent-crimson)]" : "bg-ink [--sq:var(--ink-primary)]"
            )}
          />
          <span className="relative font-display text-[0.8rem] font-bold text-gold">{n}</span>
        </span>
        <p className={cn("sh-label font-display text-lg italic", dark ? "text-white/80" : "text-ink-muted")}>{label}</p>
        <span aria-hidden="true" className="sh-thread h-px w-16 bg-linear-to-r from-gold to-transparent sm:w-28" />
      </div>
      <h2
        id={id}
        className={cn(
          "mt-3 font-display text-3xl leading-[1.08] font-bold tracking-tight sm:text-[2.6rem]",
          dark ? "text-white" : "text-ink",
          titleClassName
        )}
      >
        {children}
      </h2>
    </div>
  );
}
