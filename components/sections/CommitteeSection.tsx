import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { content } from "@/lib/content";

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
      <p className="kicker">04 / National committee • Term {committee.term}</p>
      <h2 id="committee-title" className="section-title mt-2">
        Led by volunteers from across Malaysia &amp; the UK.
      </h2>
      <p className="mt-3 max-w-[60ch] text-ink-muted">{committee.intro}</p>

      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {committee.members.map((m, i) => {
          const [bg, fg] = tones[i];
          return (
            <li key={m.name}>
              <Card className="h-full items-center text-center ring-subtle">
                <CardContent className="flex h-full flex-col items-center gap-2 px-5">
                  <Avatar className="size-20 ring-4 ring-gold ring-offset-2 ring-offset-white">
                    <AvatarFallback
                      className="font-display text-2xl font-bold"
                      style={{
                        backgroundColor: bg,
                        color: fg,
                        backgroundImage: `radial-gradient(circle at 30% 25%, rgba(255,255,255,.7) 0 18%, transparent 19%)`,
                      }}
                    >
                      {initials(m.name)}
                    </AvatarFallback>
                  </Avatar>
                  <p className="mt-2 text-xs font-bold tracking-[0.1em] text-crimson uppercase">{m.role}</p>
                  <h3 className="font-display text-lg leading-tight font-bold text-ink">{m.name}</h3>
                  <Badge variant="outline" className="h-6 rounded-full border-ink/20 bg-accent/60 px-2.5 text-ink">
                    {m.hometown} → {m.uk_base}
                  </Badge>
                  <p className="text-sm leading-relaxed text-ink-muted">{m.bio}</p>
                  <p className="mt-auto pt-2 font-display text-ink italic">&ldquo;{m.quote}&rdquo;</p>
                </CardContent>
              </Card>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
