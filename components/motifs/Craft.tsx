import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Thread spool (bobbin) with thread wound in `color`. */
export function Spool({ color, className }: { color: string; className?: string }) {
  return (
    <svg viewBox="0 0 48 64" className={className} aria-hidden="true">
      <rect x="4" y="2" width="40" height="8" rx="3" fill="#8A6A4F" />
      <rect x="4" y="54" width="40" height="8" rx="3" fill="#8A6A4F" />
      <rect x="9" y="10" width="30" height="44" fill={color} />
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={`M9 ${13 + i * 4.2}L39 ${11.5 + i * 4.2}`} stroke="#000" strokeOpacity="0.14" strokeWidth="1" />
      ))}
      <rect x="9" y="10" width="7" height="44" fill="#fff" opacity="0.18" />
      <path d="M39 30c6 2 7 10 2 16" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="24" cy="6" rx="4" ry="1.6" fill="#5C4535" />
    </svg>
  );
}

/** Wooden embroidery hoop framing round content. */
export function Hoop({ children, className, cloth = "#FFFDF7" }: { children: ReactNode; className?: string; cloth?: string }) {
  return (
    <div className={cn("relative aspect-square", className)}>
      {/* tension screw */}
      <span aria-hidden="true" className="absolute -top-3 left-1/2 z-10 h-5 w-7 -translate-x-1/2 rounded-[3px] bg-[#8A6A4F] shadow-[inset_0_-2px_0_rgba(0,0,0,0.25)]" />
      <span aria-hidden="true" className="absolute -top-5 left-1/2 z-10 size-3 -translate-x-1/2 rounded-full bg-[#5C4535]" />
      <div
        className="absolute inset-0 rounded-full p-3"
        style={{ background: "linear-gradient(145deg,#C79B6D,#8A6A4F 55%,#6E523C)" }}
      >
        <div className="size-full overflow-hidden rounded-full p-[3px]" style={{ background: "linear-gradient(145deg,#6E523C,#B88B5E)" }}>
          <div
            className="relative grid size-full place-items-center overflow-hidden rounded-full"
            style={{
              backgroundColor: cloth,
              backgroundImage:
                "repeating-linear-gradient(0deg, rgba(51,72,84,0.035) 0 1px, transparent 1px 4px), repeating-linear-gradient(90deg, rgba(51,72,84,0.035) 0 1px, transparent 1px 4px)",
            }}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Songket motifs used as a pattern book. All centred in a 100x100 box. */
export function SongketMotif({ name, className }: { name: "awan-larat" | "tampuk-manggis" | "bunga-tabur" | "pucuk-rebung"; className?: string }) {
  const gold = "#C9971C";
  const body: Record<typeof name, ReactNode> = {
    // flowing, unbroken cloud scroll
    "awan-larat": (
      <g fill="none" stroke={gold} strokeWidth="3.4" strokeLinecap="round">
        <path d="M10 60c0-16 20-16 20 0s20 16 20 0 20-16 20 0 20 16 20 0" />
        <path d="M30 60c0-9 9-11 12-6M70 60c0-9-9-11-12-6" stroke="#E04462" />
        <path d="M10 40c0-12 14-12 14 0M76 40c0-12 14-12 14 0" strokeWidth="2.4" />
      </g>
    ),
    // mangosteen calyx: four sepals holding the centre
    "tampuk-manggis": (
      <g>
        {[0, 90, 180, 270].map((r) => (
          <path key={r} transform={`rotate(${r} 50 50)`} d="M50 50C38 40 40 18 50 12C60 18 62 40 50 50Z" fill={gold} />
        ))}
        {[45, 135, 225, 315].map((r) => (
          <path key={r} transform={`rotate(${r} 50 50)`} d="M50 50C45 42 46 32 50 28C54 32 55 42 50 50Z" fill="#334854" />
        ))}
        <circle cx="50" cy="50" r="7" fill="#E04462" />
      </g>
    ),
    // scattered small flowers
    "bunga-tabur": (
      <g>
        {[
          [30, 30, 1],
          [70, 34, 0.75],
          [44, 70, 0.85],
          [78, 74, 0.6],
          [18, 64, 0.5],
        ].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
            <path d="M0-14L3.6-3.6L14 0L3.6 3.6L0 14L-3.6 3.6L-14 0L-3.6-3.6Z" fill={i % 2 ? "#E04462" : gold} />
            <circle r="3" fill="#334854" />
          </g>
        ))}
      </g>
    ),
    // bamboo shoots: nested triangles, growth upward
    "pucuk-rebung": (
      <g>
        <path d="M14 88L50 10L86 88Z" fill={gold} />
        <path d="M28 88L50 38L72 88Z" fill="#334854" />
        <path d="M40 88L50 64L60 88Z" fill="#E04462" />
        <path d="M50 22v-8" stroke={gold} strokeWidth="3" strokeLinecap="round" />
      </g>
    ),
  };
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {body[name]}
    </svg>
  );
}

/** Market stall awning: scalloped stripes. */
export function Awning({ a, b, className }: { a: string; b: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 26" preserveAspectRatio="none" className={cn("block h-7 w-full", className)} aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i}>
          <rect x={i * 20} y="0" width="20" height="16" fill={i % 2 ? b : a} />
          <path d={`M${i * 20} 16a10 10 0 0 0 20 0Z`} fill={i % 2 ? b : a} />
        </g>
      ))}
      <rect width="120" height="3" fill="#334854" opacity="0.5" />
    </svg>
  );
}

/** Night-market string lights along a sagging wire. */
export function StringLights({ className }: { className?: string }) {
  const bulbs = Array.from({ length: 25 }, (_, i) => i);
  return (
    <svg viewBox="0 0 1000 60" preserveAspectRatio="none" className={cn("block h-12 w-full", className)} aria-hidden="true">
      <path d="M0 6Q125 46 250 6Q375 46 500 6Q625 46 750 6Q875 46 1000 6" fill="none" stroke="#F9C535" strokeOpacity="0.35" strokeWidth="1.5" />
      {bulbs.map((i) => {
        const x = i * 41.6 + 4;
        const t = (x % 250) / 250;
        const y = 6 + 40 * t * (1 - t) * 2 + 4;
        const c = i % 3 === 1 ? "#E04462" : "#F9C535";
        return (
          <g key={i}>
            <circle cx={x} cy={y + 6} r="9" fill={c} opacity="0.18" />
            <ellipse cx={x} cy={y + 6} rx="3.6" ry="4.8" fill={c} />
          </g>
        );
      })}
    </svg>
  );
}

/** Neutral photo placeholder: grey silhouette until real portraits are added. */
export function PortraitPlaceholder({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <rect width="120" height="120" fill="#E2E3E6" />
      <path d="M120 0V120H40Z" fill="#D5D7DA" opacity="0.6" />
      <circle cx="60" cy="46" r="27" fill="#B6B8BC" />
      <path d="M18 120C18 92 34 76 46 74C51 78 55 79 60 79C65 79 69 78 74 74C86 76 102 92 102 120Z" fill="#B6B8BC" />
    </svg>
  );
}
