import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/SectionHeading";
import { content } from "@/lib/content";
import { kain } from "@/lib/songket";

const { committee } = content;

// Warm portrait tiles: [background, initials colour]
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

      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {committee.members.map((m, i) => {
          const [bg, fg] = tones[i];
          return (
            <li key={m.name}>
              <Card className={`h-full items-center text-center ${kain}`}>
                <CardContent className="flex h-full flex-col items-center gap-2 px-5 pt-3">
                  {/* portrait set in a songket lozenge */}
                  <div className="relative grid size-24 place-items-center">
                    <span aria-hidden="true" className="absolute inset-1 rotate-45 rounded-[3px] bg-gold" />
                    <span aria-hidden="true" className="absolute inset-[9px] rotate-45 rounded-[2px] bg-white" />
                    <Avatar className="relative size-14 rotate-45 overflow-hidden rounded-[3px] after:rounded-[3px]" style={{ backgroundColor: bg }}>
                      <AvatarFallback
                        className="-rotate-45 rounded-none bg-transparent font-display text-xl font-bold"
                        style={{ color: fg }}
                      >
                        {initials(m.name)}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                  <p className="mt-1 text-xs font-bold tracking-[0.08em] text-crimson uppercase">{m.role}</p>
                  <h3 className="font-display text-lg leading-tight font-bold text-ink">{m.name}</h3>
                  <Badge variant="outline" className="h-6 rounded-[3px] border-ink/20 bg-[#FBF6EC] px-2.5 text-ink">
                    {m.hometown} → {m.uk_base}
                  </Badge>
                  <p className="text-sm leading-relaxed text-ink-muted">{m.bio}</p>
                  <p className="mt-auto border-t border-dashed border-gold pt-3 font-display text-ink italic">&ldquo;{m.quote}&rdquo;</p>
                </CardContent>
              </Card>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
