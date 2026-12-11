import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/SectionHeading";
import { HistoryVignette } from "@/components/motifs/HistoryVignette";
import { SongketDivider } from "@/components/motifs/SongketDivider";
import { content } from "@/lib/content";
import { kain } from "@/lib/songket";

const { history } = content;
type Milestone = (typeof history.milestones)[number];

function MilestoneCard({ m, i }: { m: Milestone; i: number }) {
  return (
    <li>
      <Card className={`h-full gap-0 py-0 ${kain}`}>
        <div className="relative m-[5px] mb-0 overflow-hidden rounded-[2px] border-b border-gold/60">
          <HistoryVignette year={m.year} label={`Illustration: ${m.image_prompt.split(",")[0]}`} />
          {/* year tag cut like a ribbon end */}
          <span
            className={`absolute top-3 left-0 py-0.5 pr-4 pl-3 font-display text-sm font-bold [clip-path:polygon(0_0,100%_0,calc(100%-8px)_50%,100%_100%,0_100%)] ${
              i % 2 ? "bg-gold text-ink" : "bg-crimson text-white"
            }`}
          >
            {m.year}
          </span>
        </div>
        <CardContent className="flex flex-1 flex-col gap-2 p-4">
          <h3 className="font-display text-lg leading-snug font-bold text-ink">{m.title}</h3>
          <p className="text-sm leading-relaxed text-ink-muted">{m.body}</p>
          <p className="mt-auto pt-2 font-display text-xs text-ink-muted/80 italic">
            From the Rantau archive, {m.year} (illustration)
          </p>
        </CardContent>
      </Card>
    </li>
  );
}

export function HistorySection() {
  const firstRow = history.milestones.slice(0, 4);
  const secondRow = history.milestones.slice(4);

  return (
    <section id="history" aria-labelledby="history-title" className="px-4 py-16 sm:px-8">
      <SectionHeading n="02" label="History" id="history-title" titleClassName="max-w-[24ch]">
        {history.intro}
      </SectionHeading>

      <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {firstRow.map((m, i) => (
          <MilestoneCard key={m.year} m={m} i={i} />
        ))}
      </ol>

      {/* the weft thread that ties the years together */}
      <div aria-hidden="true" className="relative my-6">
        <SongketDivider className="rounded-[2px]" />
        <div className="absolute inset-0 hidden grid-cols-4 lg:grid">
          {firstRow.map((m) => (
            <span key={m.year} className="grid place-items-center">
              <span className="size-5 rotate-45 bg-white shadow-[inset_0_0_0_2px_var(--ink-primary),inset_0_0_0_5px_#fff,inset_0_0_0_10px_var(--accent-crimson)]" />
            </span>
          ))}
        </div>
      </div>

      <ol start={5} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {secondRow.map((m, i) => (
          <MilestoneCard key={m.year} m={m} i={i + 4} />
        ))}
      </ol>
    </section>
  );
}
