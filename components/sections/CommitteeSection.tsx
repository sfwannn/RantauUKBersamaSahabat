import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/SectionHeading";
import { pinkedEdge } from "@/components/motifs/Craft";
import { content } from "@/lib/content";

const { committee } = content;

// Each swatch: [cloth colour, thread/initials colour]
const tones = [
  ["#F8D3D9", "#C4314E"],
  ["#FCE9B0", "#334854"],
  ["#D9E4E0", "#334854"],
  ["#F3DCC4", "#8A4B2A"],
  ["#E5DDF0", "#4A3B66"],
  ["#FBE2C6", "#C4314E"],
  ["#D7E6EE", "#334854"],
  ["#F6D6C1", "#7A3E22"],
];

function initials(name: string) {
  const parts = name.split(" ").filter((p) => p.toLowerCase() !== "anak");
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export function CommitteeSection() {
  return (
    <section id="committee" aria-labelledby="committee-title" className="px-4 py-16 sm:px-8">
      <SectionHeading n="04" label={`National committee, term ${committee.term}`} id="committee-title">
        Led by volunteers from across Malaysia &amp; the UK.
      </SectionHeading>
      <p className="mt-3 max-w-[60ch] text-ink-muted">{committee.intro}</p>

      {/* Swatches hang by a thread from a wooden rod; the rod runs across every row. */}
      <ul className="mt-10 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
        {committee.members.map((m, i) => {
          const [bg, fg] = tones[i];
          return (
            <li key={m.name} className="relative pt-12">
              <span
                aria-hidden="true"
                className="absolute top-2 -right-3 -left-3 h-3"
                style={{ background: "linear-gradient(180deg,#B88B5E,#8A6A4F 60%,#5C4535)" }}
              />
              <span aria-hidden="true" className="absolute top-1 left-1/2 size-5 -translate-x-1/2 rounded-full border-[3px] border-[#C9971C]" />
              <span aria-hidden="true" className="absolute top-6 left-1/2 h-7 w-px -translate-x-1/2 bg-ink/50" />
              <div
                className={`origin-top drop-shadow-[0_10px_12px_rgba(51,72,84,0.22)] ${i % 2 ? "rotate-[1.2deg]" : "-rotate-[1deg]"}`}
              >
                <article className="flex h-full flex-col items-center bg-white pb-8 text-center" style={{ clipPath: pinkedEdge }}>
                  <div
                    aria-hidden="true"
                    className="h-16 w-full"
                    style={{
                      backgroundColor: bg,
                      backgroundImage: `repeating-linear-gradient(45deg, ${fg}22 0 2px, transparent 2px 9px), repeating-linear-gradient(-45deg, ${fg}22 0 2px, transparent 2px 9px)`,
                    }}
                  />
                  <div className="relative -mt-10 grid size-20 place-items-center">
                    <span aria-hidden="true" className="absolute inset-1 rotate-45 rounded-[3px] bg-gold" />
                    <span aria-hidden="true" className="absolute inset-[8px] rotate-45 rounded-[2px] bg-white" />
                    <Avatar className="relative size-12 rotate-45 overflow-hidden rounded-[3px] after:rounded-[3px]" style={{ backgroundColor: bg }}>
                      <AvatarFallback className="-rotate-45 rounded-none bg-transparent font-display text-lg font-bold" style={{ color: fg }}>
                        {initials(m.name)}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <div className="flex flex-1 flex-col items-center gap-2 px-5">
                    <p className="mt-1 text-xs font-bold tracking-[0.08em] text-crimson uppercase">{m.role}</p>
                    <h3 className="font-display text-lg leading-tight font-bold text-ink">{m.name}</h3>
                    <Badge variant="outline" className="h-6 rounded-[3px] border-ink/20 bg-[#FBF6EC] px-2.5 text-ink">
                      {m.hometown} → {m.uk_base}
                    </Badge>
                    <p className="text-sm leading-relaxed text-ink-muted">{m.bio}</p>
                    <p className="mt-auto border-t border-dashed border-gold pt-3 font-display text-ink italic">&ldquo;{m.quote}&rdquo;</p>
                  </div>
                </article>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
