import type { ReactNode } from "react";
import { WauKiteShape } from "./WauKite";

const N = "#334854";
const C = "#E04462";
const G = "#F9C535";
const S = "#5A6D78";
const CREAM = "#FBF6EC";

function Person({ x, y, s = 1, shirt = C, skin = "#C98E68" }: { x: number; y: number; s?: number; shirt?: string; skin?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cy="-22" r="6" fill={skin} />
      <path d="M-9 0c0-10 4-15 9-15s9 5 9 15Z" fill={shirt} />
    </g>
  );
}

const scenes: Record<number, ReactNode> = {
  // kitchen table, desktop computer, teh tarik
  1998: (
    <>
      <rect x="0" y="68" width="160" height="28" fill="#E9D7B8" />
      <rect x="20" y="62" width="120" height="6" rx="2" fill={N} />
      <rect x="58" y="30" width="40" height="30" rx="3" fill="#D9DFE1" stroke={N} strokeWidth="2" />
      <rect x="63" y="35" width="30" height="20" fill="#9FC3CF" />
      <rect x="72" y="60" width="12" height="3" fill={N} />
      <path d="M30 50h10v12H30Z M110 50h10v12h-10Z" fill={CREAM} stroke={N} strokeWidth="1.5" />
      <path d="M40 53c4 0 4 6 0 6M120 53c4 0 4 6 0 6" fill="none" stroke={N} strokeWidth="1.5" />
      <path d="M33 46c0-4 3-4 3-8M113 46c0-4 3-4 3-8" fill="none" stroke={S} strokeWidth="1.2" />
      <rect x="128" y="14" width="22" height="18" fill="#FCE9B0" stroke={N} strokeWidth="1.5" />
      <path d="M139 14v18M128 23h22" stroke={N} strokeWidth="1" />
    </>
  ),
  // community hall with bunting
  2001: (
    <>
      <path d="M8 12L40 24L72 12L104 24L136 12L156 18" fill="none" stroke={N} strokeWidth="1" />
      {[16, 48, 80, 112, 140].map((x, i) => (
        <path key={x} d={`M${x} ${15 + (i % 2) * 3}l6 10 6-10Z`} fill={[C, G, N][i % 3]} />
      ))}
      <rect x="0" y="74" width="160" height="22" fill="#E9D7B8" />
      <rect x="30" y="58" width="100" height="6" rx="2" fill={C} />
      <path d="M36 64v12M124 64v12" stroke={N} strokeWidth="2" />
      <ellipse cx="60" cy="56" rx="10" ry="3" fill={CREAM} stroke={N} />
      <ellipse cx="100" cy="56" rx="10" ry="3" fill={CREAM} stroke={N} />
      <Person x={22} y={74} s={0.9} shirt={N} />
      <Person x={142} y={74} s={0.9} shirt={G} skin="#E2B48E" />
      <g transform="translate(80 40) scale(0.18)"><WauKiteShape body={C} trim={G} flower={false} /></g>
    </>
  ),
  // UK map with lines
  2006: (
    <>
      <path d="M70 6l12 2 2 12 8 10-4 12 10 16 6 18-14 8-20 6-12 4 6-12-8-6 4-12-6-10 6-14-6-14 6-12Z" fill="#F3E7CF" stroke={N} strokeWidth="1.5" />
      {[[86, 76], [84, 56], [76, 30], [98, 84]].map(([x, y]) => (
        <path key={`${x}${y}`} d={`M98 84L${x} ${y}`} stroke={C} strokeWidth="1.4" strokeDasharray="2 2" />
      ))}
      {[[98, 84, C], [84, 56, N], [86, 76, N], [76, 30, N]].map(([x, y, f]) => (
        <circle key={`${x}${y}`} cx={x as number} cy={y as number} r="4" fill={f as string} stroke="#fff" strokeWidth="1.2" />
      ))}
      <text x="112" y="40" fontSize="8" fill={S} fontFamily="var(--font-sans)">Glasgow</text>
      <text x="112" y="58" fontSize="8" fill={S} fontFamily="var(--font-sans)">Manchester</text>
      <text x="112" y="76" fontSize="8" fill={S} fontFamily="var(--font-sans)">Birmingham</text>
    </>
  ),
  // helpline desk
  2012: (
    <>
      <rect x="0" y="70" width="160" height="26" fill="#E9D7B8" />
      <rect x="24" y="64" width="112" height="6" rx="2" fill={N} />
      <Person x={70} y={64} s={1.4} shirt={S} skin="#B07A55" />
      <path d="M62 30c-6 2-6 10 0 12" fill="none" stroke={N} strokeWidth="3" strokeLinecap="round" />
      <rect x="96" y="50" width="22" height="14" rx="2" fill={CREAM} stroke={N} strokeWidth="1.5" />
      <path d="M118 22c-4-6-14-2-10 6l10 8 10-8c4-8-6-12-10-6Z" fill={C} />
    </>
  ),
  // train station, suitcase, autumn
  2017: (
    <>
      <path d="M0 40h160" stroke={N} strokeWidth="2" />
      <path d="M10 40c20-26 120-26 140 0" fill="none" stroke={N} strokeWidth="2" />
      <rect x="66" y="16" width="28" height="10" rx="2" fill={N} />
      <text x="80" y="24" textAnchor="middle" fontSize="7" fill={G} fontFamily="var(--font-sans)">LEEDS</text>
      <rect x="0" y="78" width="160" height="18" fill="#D9CBB2" />
      <Person x={58} y={78} s={1.3} shirt={C} />
      <Person x={100} y={78} s={1.3} shirt={N} skin="#E2B48E" />
      <rect x="114" y="62" width="14" height="16" rx="2" fill={G} stroke={N} strokeWidth="1.5" />
      <path d="M118 62v-4h6v4" fill="none" stroke={N} strokeWidth="1.5" />
      {[[20, 60], [36, 70], [140, 56], [150, 72]].map(([x, y]) => (
        <path key={x} d={`M${x} ${y}c4-6 10-2 6 4-4 2-8 0-6-4Z`} fill="#D9822B" />
      ))}
    </>
  ),
  // video call grid
  2020: (
    <>
      <rect x="18" y="8" width="124" height="80" rx="6" fill={N} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 24 + (i % 3) * 40;
        const y = 14 + Math.floor(i / 3) * 36;
        return (
          <g key={i}>
            <rect x={x} y={y} width="36" height="32" rx="3" fill={[CREAM, "#FCE9B0", "#F8D3D9"][i % 3]} />
            <Person x={x + 18} y={y + 32} s={0.75} shirt={[C, S, G, N, C, S][i]} skin={i % 2 ? "#E2B48E" : "#B07A55"} />
          </g>
        );
      })}
    </>
  ),
  // outdoor festival, string lights
  2023: (
    <>
      <rect width="160" height="96" fill="#2E3F4A" />
      <path d="M0 14C40 30 120 30 160 14" fill="none" stroke={CREAM} strokeWidth="0.8" />
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} cx={10 + i * 17.5} cy={19 + Math.sin((i / 8) * Math.PI) * 8} r="2.4" fill={G} />
      ))}
      <rect x="0" y="74" width="160" height="22" fill="#5E8C55" />
      {[16, 62, 108].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 52l18-16 18 16Z`} fill={i === 1 ? G : C} />
          <rect x={x} y="52" width="36" height="22" fill={CREAM} />
          <rect x={x + 6} y="58" width="24" height="16" fill="#F8D3D9" />
        </g>
      ))}
    </>
  ),
  // group together
  2026: (
    <>
      <circle cx="80" cy="96" r="70" fill={G} opacity="0.35" />
      {[
        [30, C, "#B07A55"],
        [54, N, "#E2B48E"],
        [80, G, "#C98E68"],
        [106, S, "#8A5A3C"],
        [130, C, "#E2B48E"],
      ].map(([x, shirt, skin]) => (
        <Person key={x as number} x={x as number} y={92} s={1.5} shirt={shirt as string} skin={skin as string} />
      ))}
      <g transform="translate(130 22) scale(0.2)"><WauKiteShape body={C} trim={G} flower={false} /></g>
    </>
  ),
};

/** Minimal vector vignette for a history milestone. */
export function HistoryVignette({ year, label }: { year: number; label: string }) {
  return (
    <svg viewBox="0 0 160 96" className="block h-auto w-full" role="img" aria-label={label}>
      <rect width="160" height="96" fill={CREAM} />
      {scenes[year]}
    </svg>
  );
}
