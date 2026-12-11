/** Illustrated site plan of the fictional Riverside Fields venue. Not a real map. */
export const mapZones = [
  { name: "Jalan Makan", color: "#E04462" },
  { name: "Pentas Utama", color: "#334854" },
  { name: "Kampung Kids", color: "#F9C535" },
  { name: "Rantau Talks Tent", color: "#3F7F8C" },
  { name: "Pasar Malam Walk", color: "#C4314E" },
] as const;

function Label({ x, y, children, light = false }: { x: number; y: number; children: string; light?: boolean }) {
  const w = children.length * 6.2 + 14;
  return (
    <g transform={`translate(${x - w / 2} ${y - 9})`}>
      <rect width={w} height="18" rx="9" fill={light ? "#334854" : "#fff"} stroke="#334854" strokeWidth="1.2" />
      <text x={w / 2} y="12.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={light ? "#fff" : "#334854"} fontFamily="var(--font-sans)">
        {children}
      </text>
    </g>
  );
}

function Tent({ x, y, fill }: { x: number; y: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 14L10 0L20 14Z" fill={fill} stroke="#334854" strokeWidth="1" />
      <rect x="0" y="14" width="20" height="8" fill="#FBF6EC" stroke="#334854" strokeWidth="1" />
    </g>
  );
}

export function RiversideMapIllustration() {
  return (
    <svg
      viewBox="0 0 420 280"
      className="block h-auto w-full"
      role="img"
      aria-label="Illustrated site plan of Riverside Fields (fictional): Jalan Makan food street along the north edge, Pentas Utama main stage in the centre, Kampung Kids to the west, Rantau Talks tent to the east, the Pasar Malam walk following the river along the south."
    >
      <rect width="420" height="280" fill="#A8C98C" />
      {/* mown stripes */}
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={i * 56} y="0" width="28" height="280" fill="#fff" opacity="0.06" />
      ))}
      {/* river curve */}
      <path d="M0 236C80 214 150 250 230 236S370 206 420 222V280H0Z" fill="#8DB8C6" />
      <path d="M0 236C80 214 150 250 230 236S370 206 420 222" fill="none" stroke="#fff" strokeWidth="2" opacity="0.6" />
      <path d="M40 256h30M180 262h40M320 244h30" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />

      {/* paths */}
      <path d="M210 30V206M40 128H380" stroke="#EADFC8" strokeWidth="10" strokeLinecap="round" />

      {/* trees */}
      {[[18, 40], [24, 190], [400, 60], [396, 180], [120, 200], [300, 196]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="11" fill="#5E8C55" stroke="#4C7546" strokeWidth="1" />
      ))}

      {/* Jalan Makan: stall street */}
      <rect x="64" y="20" width="292" height="44" rx="8" fill="#E04462" opacity="0.18" stroke="#E04462" strokeWidth="1.5" strokeDasharray="4 3" />
      {Array.from({ length: 11 }, (_, i) => (
        <Tent key={i} x={72 + i * 25.5} y={30} fill={i % 2 ? "#F9C535" : "#E04462"} />
      ))}
      <Label x={210} y={76}>Jalan Makan</Label>

      {/* Pentas Utama */}
      <g transform="translate(210 140)">
        <path d="M-58 22A58 58 0 0 1 58 22" fill="#334854" opacity="0.16" />
        <rect x="-36" y="-26" width="72" height="34" rx="5" fill="#334854" />
        <path d="M-36-26h72l-8-10h-56Z" fill="#F9C535" stroke="#334854" strokeWidth="1.2" />
        <circle cx="-22" cy="-2" r="3" fill="#F9C535" />
        <circle cx="22" cy="-2" r="3" fill="#F9C535" />
      </g>
      <Label x={210} y={178} light>Pentas Utama</Label>

      {/* Kampung Kids */}
      <rect x="46" y="96" width="92" height="64" rx="12" fill="#F9C535" stroke="#334854" strokeWidth="1.5" />
      <path d="M92 104l10 12-10 14-10-14Z" fill="#E04462" stroke="#334854" strokeWidth="1" />
      <path d="M92 130c-4 6 4 10 0 16" fill="none" stroke="#334854" strokeWidth="1.2" />
      <Label x={92} y={170}>Kampung Kids</Label>

      {/* Rantau Talks Tent */}
      <g transform="translate(330 120)">
        <path d="M-36 22L0-22L36 22Z" fill="#3F7F8C" stroke="#334854" strokeWidth="1.5" />
        <path d="M-12 22L0-22L12 22" fill="#FBF6EC" opacity="0.8" />
        <path d="M0-22v-8" stroke="#334854" strokeWidth="1.5" />
        <path d="M0-30l8 3-8 3" fill="#E04462" />
      </g>
      <Label x={330} y={158}>Rantau Talks Tent</Label>

      {/* Pasar Malam Walk with lanterns */}
      <path d="M30 214C110 196 170 226 236 212S360 190 404 200" fill="none" stroke="#C4314E" strokeWidth="2.5" strokeDasharray="7 5" />
      {[[60, 207], [110, 202], [160, 214], [210, 216], [262, 206], [314, 198], [366, 196]].map(([x, y], i) => (
        <g key={x}>
          <circle cx={x} cy={y - 8} r="4.5" fill={i % 2 ? "#F9C535" : "#E04462"} stroke="#334854" strokeWidth="0.8" />
        </g>
      ))}
      <Label x={128} y={232}>Pasar Malam Walk</Label>

      {/* entrance + compass */}
      <g transform="translate(210 14)">
        <rect x="-22" y="-8" width="44" height="14" rx="3" fill="#334854" />
        <text y="3" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#F9C535" fontFamily="var(--font-sans)">GATE</text>
      </g>
      <g transform="translate(392 22)" fontFamily="var(--font-sans)">
        <circle r="13" fill="#fff" stroke="#334854" strokeWidth="1.2" />
        <path d="M0-9l4 9h-8Z" fill="#E04462" />
        <text y="10" textAnchor="middle" fontSize="7" fontWeight="700" fill="#334854">N</text>
      </g>
      <text x="12" y="272" fontSize="9" fontWeight="600" fill="#fff" fontFamily="var(--font-sans)">
        Riverside Fields — fictional venue, not to scale
      </text>
    </svg>
  );
}
