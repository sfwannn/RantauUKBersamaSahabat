import { HeartHandshake, Link2, Sparkles, Sprout } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeading } from "@/components/SectionHeading";
import { PucukRebung, weaveBackground } from "@/components/motifs/SongketDivider";
import { content } from "@/lib/content";
import { kain } from "@/lib/songket";

const { vision_mission: vm } = content;
const icons = [Link2, HeartHandshake, Sparkles, Sprout];

function Statement({ title, text, tone }: { title: string; text: string; tone: "crimson" | "ink" }) {
  return (
    <div
      className={`relative flex flex-col overflow-hidden rounded-[6px] text-white ${tone === "crimson" ? "bg-crimson" : "bg-ink"}`}
      style={{ backgroundImage: weaveBackground, backgroundSize: "18px 18px" }}
    >
      <div className="flex-1 p-7 sm:p-9">
        <h3 className="font-display text-lg text-gold italic">{title}</h3>
        <p className="mt-3 max-w-[30ch] font-display text-2xl leading-snug font-medium sm:text-3xl">{text}</p>
      </div>
      <PucukRebung />
    </div>
  );
}

export function VisionMissionSection() {
  return (
    <section id="vision" aria-labelledby="vision-title" className="px-4 py-16 sm:px-8">
      <SectionHeading n="03" label="Vision, mission & values" id="vision-title">
        What anchors our community.
      </SectionHeading>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <Statement title="Our vision" text={vm.vision} tone="crimson" />
        <Statement title="Our mission" text={vm.mission} tone="ink" />
      </div>

      <h3 className="mt-12 font-display text-xl font-bold text-ink">Core commitments</h3>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {vm.commitments.map((c, i) => {
          const Icon = icons[i];
          return (
            <li key={c.title}>
              <Card className={`h-full ${kain}`}>
                <CardContent className="space-y-3 px-5 pt-1">
                  <span className="relative grid size-12 place-items-center">
                    <span aria-hidden="true" className="absolute inset-1.5 rotate-45 rounded-[2px] bg-accent ring-1 ring-gold" />
                    <Icon className="relative size-5 text-crimson" aria-hidden="true" />
                  </span>
                  <h4 className="font-display text-lg font-bold text-ink">{c.title}</h4>
                  <p className="text-sm leading-relaxed text-ink-muted">{c.body}</p>
                </CardContent>
              </Card>
            </li>
          );
        })}
      </ul>

      <h3 className="mt-12 font-display text-xl font-bold text-ink">Cultural pillars</h3>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {vm.values.map((v) => (
          <li key={v.name} className="overflow-hidden rounded-[4px] border-2 border-ink bg-gold text-center text-ink">
            <div className="bg-ink pt-1.5">
              <PucukRebung />
            </div>
            <div className="px-5 pt-4 pb-5">
              <p className="font-display text-2xl font-extrabold" lang="ms">
                {v.name}
              </p>
              <p className="mt-1 text-sm font-medium">{v.meaning}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
