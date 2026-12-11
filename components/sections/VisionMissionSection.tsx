import { HeartHandshake, Link2, Sparkles, Sprout } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { BungaRaya } from "@/components/motifs/BungaRaya";
import { content } from "@/lib/content";

const { vision_mission: vm } = content;
const icons = [Link2, HeartHandshake, Sparkles, Sprout];

export function VisionMissionSection() {
  return (
    <section id="vision" aria-labelledby="vision-title" className="px-4 py-16 sm:px-8">
      <p className="kicker">03 / Vision, mission &amp; values</p>
      <h2 id="vision-title" className="section-title mt-2">
        What anchors our community.
      </h2>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <div className="relative overflow-hidden rounded-2xl bg-crimson p-7 text-white sm:p-9">
          <BungaRaya size={140} className="absolute -right-8 -bottom-10 opacity-25" />
          <h3 className="text-sm font-semibold text-gold">Our vision</h3>
          <p className="relative mt-3 max-w-[30ch] font-display text-2xl leading-snug font-medium sm:text-3xl">{vm.vision}</p>
        </div>
        <div className="relative overflow-hidden rounded-2xl bg-ink p-7 text-white sm:p-9">
          <h3 className="text-sm font-semibold text-gold">Our mission</h3>
          <p className="relative mt-3 max-w-[32ch] font-display text-2xl leading-snug font-medium sm:text-3xl">{vm.mission}</p>
        </div>
      </div>

      <h3 className="mt-12 font-display text-xl font-bold text-ink">Core commitments</h3>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {vm.commitments.map((c, i) => {
          const Icon = icons[i];
          return (
            <li key={c.title}>
              <Card className="h-full ring-subtle">
                <CardContent className="space-y-3 px-5">
                  <span className="grid size-11 place-items-center rounded-full bg-accent text-crimson ring-1 ring-gold">
                    <Icon className="size-5" aria-hidden="true" />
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
          <li key={v.name} className="rounded-xl border-2 border-ink bg-gold px-5 py-5 text-center text-ink shadow-[4px_4px_0_var(--ink-primary)]">
            <p className="font-display text-2xl font-extrabold" lang="ms">
              {v.name}
            </p>
            <p className="mt-1 text-sm font-medium">{v.meaning}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
