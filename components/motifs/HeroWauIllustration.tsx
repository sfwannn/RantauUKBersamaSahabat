import { HeroSlider } from "@/components/HeroSlider";
import { PhotoSlot } from "@/components/PhotoSlot";
import { heroPhotos } from "@/data/photos";
import { BungaRaya } from "./BungaRaya";
import { songketFieldBackground } from "./SongketDivider";
import { WauKiteShape } from "./WauKite";

function Tree({ x, y, r, shade = "#5E8C55" }: { x: number; y: number; r: number; shade?: string }) {
  return (
    <g>
      <rect x={x - 2.5} y={y} width="5" height={r * 1.2} fill="#6B5444" />
      <circle cx={x} cy={y - r * 0.2} r={r} fill={shade} />
      <circle cx={x - r * 0.55} cy={y + r * 0.2} r={r * 0.7} fill={shade} />
      <circle cx={x + r * 0.55} cy={y + r * 0.15} r={r * 0.72} fill={shade} />
      <circle cx={x - r * 0.25} cy={y - r * 0.45} r={r * 0.35} fill="#fff" opacity="0.12" />
    </g>
  );
}

/** Songket-framed slider: the wau bulan over a London park first, then community photos. */
export function HeroWauIllustration({ caption }: { caption: { title: string; items: string[] } }) {
  return (
    <figure
      className="relative rounded-[6px] p-3 shadow-[0_22px_44px_-24px_rgba(51,72,84,0.6)] ring-2 ring-ink"
      style={{ backgroundImage: songketFieldBackground, backgroundSize: "24px 24px", backgroundPosition: "center" }}
    >
      <div className="overflow-hidden rounded-[3px] border-2 border-gold bg-[#FBF6EC] shadow-[0_0_0_2px_var(--ink-primary)]">
        <HeroSlider
          label="Rantau UK in pictures"
          slides={[
            {
              title: caption.title,
              text: caption.items.join(" • "),
              node: (
        <svg
          viewBox="0 0 480 320"
          className="block h-auto w-full"
          role="img"
          aria-label="Illustration: a Malaysian wau bulan kite flying over a London park with Big Ben and the London Eye"
        >
          <defs>
            <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FCF4DE" />
              <stop offset="1" stopColor="#F4E2C8" />
            </linearGradient>
            <linearGradient id="hero-river" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#8DB8C6" />
              <stop offset="1" stopColor="#A9CBD5" />
            </linearGradient>
          </defs>
          <rect width="480" height="320" fill="url(#hero-sky)" />
          <circle cx="400" cy="70" r="34" fill="#F9C535" opacity="0.35" />

          {/* clouds */}
          <g fill="#fff" opacity="0.9">
            <path d="M40 70c4-14 24-16 30-4 8-6 22-2 22 10H34c0-4 2-6 6-6Z" />
            <path d="M300 46c4-12 20-14 26-3 7-5 19-2 19 9h-50c0-4 2-6 5-6Z" />
          </g>
          {/* birds */}
          <path d="M250 70q5-5 10 0q5-5 10 0M282 90q4-4 8 0q4-4 8 0" fill="none" stroke="#334854" strokeWidth="1.6" strokeLinecap="round" />

          {/* far skyline */}
          <path d="M150 230V200h14v-12h10v12h18v-20h8v20h22v-8h16v38Z" fill="#CDD6D8" />

          {/* Westminster */}
          <g fill="#8C9EA6">
            <rect x="238" y="196" width="78" height="44" />
            {[244, 258, 272, 286, 300].map((x) => (
              <path key={x} d={`M${x} 196v-10l4-6 4 6v10Z`} />
            ))}
          </g>
          <g fill="#FBF6EC" opacity="0.6">
            {[244, 256, 268, 280, 292, 304].map((x) => (
              <rect key={x} x={x} y="206" width="5" height="14" rx="2.5" />
            ))}
          </g>

          {/* Big Ben */}
          <g>
            <rect x="320" y="118" width="24" height="122" fill="#6F8590" />
            <rect x="316" y="140" width="32" height="34" fill="#5A6D78" />
            <circle cx="332" cy="157" r="11" fill="#FBF6EC" stroke="#334854" strokeWidth="2" />
            <path d="M332 157V150M332 157l5 3" stroke="#334854" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M318 118l14-30 14 30Z" fill="#5A6D78" />
            <path d="M332 88V74" stroke="#334854" strokeWidth="2" />
            <circle cx="332" cy="72" r="2.4" fill="#F9C535" />
            {[190, 204, 218].map((y) => (
              <rect key={y} x="326" y={y} width="12" height="7" rx="3" fill="#FBF6EC" opacity="0.5" />
            ))}
          </g>

          {/* London Eye */}
          <g>
            <circle cx="418" cy="182" r="52" fill="none" stroke="#334854" strokeWidth="3" />
            <circle cx="418" cy="182" r="44" fill="none" stroke="#5A6D78" strokeWidth="1" />
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i * Math.PI) / 6;
              const x = 418 + Math.cos(a) * 52;
              const y = 182 + Math.sin(a) * 52;
              return (
                <g key={i}>
                  <line x1="418" y1="182" x2={x} y2={y} stroke="#5A6D78" strokeWidth="0.9" />
                  <rect x={x - 3.5} y={y - 3} width="7" height="6" rx="3" fill={i % 3 === 0 ? "#E04462" : "#F9C535"} stroke="#334854" strokeWidth="0.8" />
                </g>
              );
            })}
            <circle cx="418" cy="182" r="5" fill="#334854" />
            <path d="M418 182l-18 58M418 182l18 58" stroke="#334854" strokeWidth="3" />
          </g>

          {/* river */}
          <path d="M0 244C120 236 260 252 480 238V262C300 272 140 256 0 266Z" fill="url(#hero-river)" />
          <path d="M60 252h40M200 254h50M340 250h44" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />

          {/* park */}
          <path d="M0 262C140 252 300 274 480 258V320H0Z" fill="#9CC07F" />
          <path d="M0 290C120 276 260 300 480 282V320H0Z" fill="#86AF6B" />
          <path d="M60 320C120 296 200 290 290 300C340 306 380 302 420 292" fill="none" stroke="#EADFC8" strokeWidth="9" strokeLinecap="round" />

          {/* lamp post */}
          <g stroke="#334854" strokeWidth="2.4" strokeLinecap="round">
            <path d="M250 296v-34" />
            <path d="M246 262h8" />
          </g>
          <circle cx="250" cy="258" r="4" fill="#F9C535" stroke="#334854" strokeWidth="1.5" />

          <Tree x={38} y={238} r={26} />
          <Tree x={92} y={250} r={20} shade="#6E9A5F" />
          <Tree x={470} y={248} r={22} />
          <Tree x={196} y={262} r={14} shade="#6E9A5F" />

          {/* kite string, then kite */}
          <path d="M168 154C150 210 120 250 96 320" fill="none" stroke="#334854" strokeWidth="1.3" strokeDasharray="3 3" />
          <g transform="translate(170 108) scale(0.86)">
            <g className="wau-drift">
              <WauKiteShape body="#E04462" trim="#F9C535" />
              <path d="M0 36c-6 14 6 22 0 36s6 22 0 34" fill="none" stroke="#334854" strokeWidth="2" />
            </g>
          </g>
        </svg>
              ),
            },
            ...heroPhotos.map((p) => ({
              title: p.title,
              text: p.text,
              node: <PhotoSlot photo={p} className="aspect-[3/2] w-full" sizes="(min-width: 1024px) 520px, calc(100vw - 120px)" />,
            })),
          ]}
        />
      </div>

      {(["-top-3 -left-3", "-top-3 -right-3", "-bottom-3 -left-3", "-bottom-3 -right-3"] as const).map((pos, i) => (
        <BungaRaya
          key={pos}
          size={38}
          className={`absolute ${pos} drop-shadow-sm`}
          rotate={i * 36}
        />
      ))}
    </figure>
  );
}
