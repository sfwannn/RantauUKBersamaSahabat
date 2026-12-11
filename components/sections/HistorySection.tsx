import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { HistoryVignette } from "@/components/motifs/HistoryVignette";
import { SongketDivider } from "@/components/motifs/SongketDivider";
import { content } from "@/lib/content";

const { history } = content;

export function HistorySection() {
  return (
    <section id="history" aria-labelledby="history-title" className="px-4 py-16 sm:px-8">
      <p className="kicker">02 / History</p>
      <h2 id="history-title" className="section-title mt-2 max-w-[24ch]">
        {history.intro}
      </h2>

      <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {history.milestones.map((m, i) => (
          <li key={m.year}>
            <Card className="h-full gap-0 py-0 ring-subtle">
              <div className="relative border-b border-subtle">
                <HistoryVignette year={m.year} label={`Illustration: ${m.image_prompt.split(",")[0]}`} />
                <Badge
                  className={`absolute top-3 left-3 h-6 rounded-full px-2.5 font-display text-sm font-bold ${
                    i % 2 ? "bg-gold text-ink" : "bg-crimson text-white"
                  }`}
                >
                  {m.year}
                </Badge>
              </div>
              <CardContent className="flex flex-1 flex-col gap-2 p-4">
                <h3 className="font-display text-lg leading-snug font-bold text-ink">{m.title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">{m.body}</p>
                <p className="mt-auto pt-2 text-xs text-ink-muted/80 italic">
                  From the Rantau archive, {m.year} (illustration)
                </p>
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
      <SongketDivider className="mt-14 rounded-full" />
    </section>
  );
}
