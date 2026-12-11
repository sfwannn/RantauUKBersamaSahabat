"use client";

import type { ComponentType } from "react";
import { CalendarDays, Clock, MapPin, MessagesSquare, MicVocal, Moon, UtensilsCrossed } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useActionModal, type ModalMode } from "@/components/ActionModal";
import { mapZones, RiversideMapIllustration } from "@/components/motifs/RiversideMapIllustration";
import { WauKiteShape } from "@/components/motifs/WauKite";
import { PucukRebung, SongketDivider, weaveBackground } from "@/components/motifs/SongketDivider";
import { SectionHeading } from "@/components/SectionHeading";
import { kain } from "@/lib/songket";
import { content } from "@/lib/content";

const ev = content.flagship_event;

function WauIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="-70 -62 140 112" className={className} aria-hidden="true">
      <WauKiteShape body="currentColor" trim="#F9C535" flower={false} />
    </svg>
  );
}

const zoneIcons: ComponentType<{ className?: string }>[] = [UtensilsCrossed, MicVocal, WauIcon, MessagesSquare, Moon];

const ctaModal: { mode: ModalMode; title: string; description: string }[] = [
  { mode: "tickets", title: "Get early-bird tickets", description: `${ev.name}, ${ev.dates.display}. ${ev.venue}.` },
  { mode: "volunteer", title: "Volunteer at the festival", description: `Join the ${ev.last_year[3].value}-strong crew that keeps Festival Rantau running.` },
  { mode: "stall", title: "Apply for a stall", description: ev.highlights[0].body },
];

export function FestivalSection() {
  const openModal = useActionModal();

  return (
    <section id="festival" aria-labelledby="festival-title" className="px-4 py-16 sm:px-8">
      {/* Kepala kain: the head panel of the sarong, woven gold on navy silk. */}
      <div
        className="relative overflow-hidden rounded-[6px] bg-ink text-white ring-2 ring-ink"
        style={{ backgroundImage: weaveBackground, backgroundSize: "18px 18px" }}
      >
        <SongketDivider />
        <PucukRebung down />
        <div className="px-5 pt-8 pb-10 sm:px-10 sm:pt-10 sm:pb-12">
        <SectionHeading
          n="05"
          label={`Flagship event, ${ev.edition}`}
          id="festival-title"
          dark
          titleClassName="text-5xl font-extrabold sm:text-6xl"
        >
          {ev.name}
        </SectionHeading>
        <p className="mt-3 font-display text-xl text-white/90 italic">{ev.tagline}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {[
            { Icon: CalendarDays, text: ev.dates.display },
            { Icon: Clock, text: `${ev.hours} (${ev.dates.timezone})` },
            { Icon: MapPin, text: ev.venue },
          ].map(({ Icon, text }) => (
            <li key={text}>
              <Badge variant="outline" className="h-8 gap-1.5 rounded-[3px] border-white/25 bg-ink/60 px-3 text-sm text-white shadow-[inset_0_-2px_0_var(--accent-gold)]">
                <Icon className="text-gold" aria-hidden="true" />
                {text}
              </Badge>
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-[68ch] leading-relaxed text-white/80">{ev.description}</p>

        <div className="mt-8">
          <h3 className="text-sm font-semibold text-gold">Festival Rantau 2026 in numbers</h3>
          <dl className="mt-3 grid grid-cols-2 overflow-hidden rounded-[4px] border border-gold/40 bg-ink/50 md:grid-cols-4">
            {ev.last_year.map((s) => (
              <div key={s.label} className="flex flex-col border-gold/25 p-4 not-last:border-r max-md:nth-[2]:border-r-0 max-md:nth-[-n+2]:border-b">
                <dt className="text-sm text-white/75">{s.label}</dt>
                <dd className="order-first font-display text-3xl font-bold text-gold">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <h3 className="mt-10 font-display text-xl font-bold">Festival zones</h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {ev.highlights.map((h, i) => {
            const Icon = zoneIcons[i];
            return (
              <li key={h.title}>
                <Card className={`h-full gap-2 px-0 ${kain} ring-0`}>
                  <CardContent className="space-y-2 px-4">
                    <span className="relative grid size-11 place-items-center text-crimson">
                      <span aria-hidden="true" className="absolute inset-1.5 rotate-45 rounded-[2px] bg-accent ring-1 ring-gold" />
                      <Icon className="relative size-5" />
                    </span>
                    <h4 className="font-display text-base leading-snug font-bold text-ink" lang="ms">
                      {h.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-ink-muted">{h.body}</p>
                  </CardContent>
                </Card>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <Card className={`gap-3 text-ink ${kain} ring-0`}>
            <CardHeader>
              <CardTitle className="font-display text-xl font-bold">Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue={ev.programme[0].day} className="gap-3">
                <TabsList className="h-10 w-full rounded-[4px] bg-[#FBF6EC] p-1 ring-1 ring-ink/12 group-data-horizontal/tabs:h-10">
                  {ev.programme.map((d) => (
                    <TabsTrigger
                      key={d.day}
                      value={d.day}
                      className="rounded-[3px] text-ink data-active:bg-crimson data-active:text-white data-active:shadow-[inset_0_-3px_0_var(--accent-gold)]"
                    >
                      {d.day}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {ev.programme.map((d) => (
                  <TabsContent key={d.day} value={d.day}>
                    <ol className="divide-y divide-subtle">
                      {d.items.map((it) => (
                        <li key={it.time} className="grid grid-cols-[4.5rem_1fr] items-baseline gap-3 py-3">
                          <time className="font-display text-lg font-bold text-crimson tabular-nums">{it.time}</time>
                          <span className="text-sm text-ink">{it.title}</span>
                        </li>
                      ))}
                    </ol>
                    <p className="mt-2 text-xs text-ink-muted">All times UK ({ev.dates.timezone}).</p>
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>

          <Card id="tickets" className={`gap-3 text-ink ${kain} ring-0`}>
            <CardHeader>
              <CardTitle className="font-display text-xl font-bold">Venue &amp; tickets</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="overflow-hidden rounded-[3px] border-2 border-ink shadow-[0_0_0_3px_#fff,0_0_0_4px_var(--accent-gold)]">
                <RiversideMapIllustration />
              </div>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-muted" aria-label="Map key">
                {mapZones.map((z) => (
                  <li key={z.name} className="flex items-center gap-1.5">
                    <span className="size-2.5 rotate-45 ring-1 ring-ink/30" style={{ background: z.color }} />
                    {z.name}
                  </li>
                ))}
              </ul>
              <Separator />
              <ul className="divide-y divide-subtle">
                {ev.tickets.map((t) => (
                  <li key={t.type} className="flex items-baseline justify-between gap-4 py-2.5">
                    <span className="text-sm">{t.type}</span>
                    <span className="font-display text-xl font-bold">{t.price}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {ev.ctas.map((c, i) => (
            <Button
              key={c.label}
              size="lg"
              variant={i === 0 ? "songket" : "kainDark"}
              className="h-12 px-6 text-base"
              onClick={() => openModal(ctaModal[i].title, ctaModal[i].description, ctaModal[i].mode)}
            >
              {c.label}
            </Button>
          ))}
        </div>
        </div>
        <PucukRebung />
        <SongketDivider />
      </div>
    </section>
  );
}
