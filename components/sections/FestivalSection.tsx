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
      <div className="relative overflow-hidden rounded-3xl bg-ink px-5 py-10 text-white sm:px-10 sm:py-12">
        <svg aria-hidden="true" viewBox="-70 -62 140 112" className="pointer-events-none absolute -top-6 -right-10 w-64 rotate-12 opacity-10">
          <WauKiteShape body="#F9C535" trim="#E04462" />
        </svg>

        <p className="kicker text-gold">05 / Flagship event • {ev.edition}</p>
        <h2 id="festival-title" className="mt-2 font-display text-4xl leading-[1.05] font-extrabold sm:text-5xl">
          {ev.name}
        </h2>
        <p className="mt-3 font-display text-xl text-white/90 italic">{ev.tagline}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {[
            { Icon: CalendarDays, text: ev.dates.display },
            { Icon: Clock, text: `${ev.hours} (${ev.dates.timezone})` },
            { Icon: MapPin, text: ev.venue },
          ].map(({ Icon, text }) => (
            <li key={text}>
              <Badge variant="outline" className="h-8 gap-1.5 rounded-full border-white/25 bg-white/10 px-3 text-sm text-white">
                <Icon className="text-gold" aria-hidden="true" />
                {text}
              </Badge>
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-[68ch] leading-relaxed text-white/80">{ev.description}</p>

        <div className="mt-8">
          <h3 className="text-sm font-semibold text-gold">Festival Rantau 2026 in numbers</h3>
          <dl className="mt-3 grid grid-cols-2 overflow-hidden rounded-xl border border-white/15 md:grid-cols-4">
            {ev.last_year.map((s) => (
              <div key={s.label} className="flex flex-col border-white/15 p-4 not-last:border-r max-md:nth-[2]:border-r-0 max-md:nth-[-n+2]:border-b">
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
                <Card className="h-full gap-2 bg-white px-0 ring-0">
                  <CardContent className="space-y-2 px-4">
                    <span className="grid size-10 place-items-center rounded-lg bg-accent text-crimson">
                      <Icon className="size-5" />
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
          <Card className="gap-3 bg-white text-ink ring-0">
            <CardHeader>
              <CardTitle className="font-display text-xl font-bold">Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue={ev.programme[0].day} className="gap-3">
                <TabsList className="h-10 w-full rounded-full bg-muted p-1 group-data-horizontal/tabs:h-10">
                  {ev.programme.map((d) => (
                    <TabsTrigger
                      key={d.day}
                      value={d.day}
                      className="rounded-full text-ink data-active:bg-crimson data-active:text-white"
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

          <Card id="tickets" className="gap-3 bg-white text-ink ring-0">
            <CardHeader>
              <CardTitle className="font-display text-xl font-bold">Venue &amp; tickets</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="overflow-hidden rounded-lg border-2 border-ink">
                <RiversideMapIllustration />
              </div>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-muted" aria-label="Map key">
                {mapZones.map((z) => (
                  <li key={z.name} className="flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full ring-1 ring-ink/30" style={{ background: z.color }} />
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
              variant={i === 0 ? "default" : "outline"}
              className={
                i === 0
                  ? "h-12 rounded-full bg-crimson px-6 text-base text-white hover:bg-crimson-dark"
                  : "h-12 rounded-full border-white/40 bg-transparent px-6 text-base text-white hover:bg-white hover:text-ink"
              }
              onClick={() => openModal(ctaModal[i].title, ctaModal[i].description, ctaModal[i].mode)}
            >
              {c.label}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
