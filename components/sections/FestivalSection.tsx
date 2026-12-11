"use client";

import type { ComponentType } from "react";
import { CalendarDays, Clock, MapPin, MessagesSquare, MicVocal, Moon, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useActionModal, type ModalMode } from "@/components/ActionModal";
import { Awning, StringLights } from "@/components/motifs/Craft";
import { mapZones, RiversideMapIllustration } from "@/components/motifs/RiversideMapIllustration";
import { WauKiteShape } from "@/components/motifs/WauKite";
import { PucukRebung, SongketDivider, weaveBackground } from "@/components/motifs/SongketDivider";
import { SectionHeading } from "@/components/SectionHeading";
import { PhotoSlot } from "@/components/PhotoSlot";
import { zonePhotos } from "@/data/photos";
import { content } from "@/lib/content";
import { kain } from "@/lib/songket";
import { cn } from "@/lib/utils";

const ev = content.flagship_event;

function WauIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="-70 -62 140 112" className={className} aria-hidden="true">
      <WauKiteShape body="currentColor" trim="#F9C535" flower={false} />
    </svg>
  );
}

const zoneIcons: ComponentType<{ className?: string }>[] = [UtensilsCrossed, MicVocal, WauIcon, MessagesSquare, Moon];
const awnings: [string, string][] = [
  ["#E04462", "#FFFDF6"],
  ["#F9C535", "#334854"],
  ["#3F7F8C", "#FFFDF6"],
  ["#FFFDF6", "#E04462"],
  ["#C4314E", "#F9C535"],
];

const ctaModal: { mode: ModalMode; title: string; description: string }[] = [
  { mode: "tickets", title: "Get early-bird tickets", description: `${ev.name}, ${ev.dates.display}. ${ev.venue}.` },
  { mode: "volunteer", title: "Volunteer at the festival", description: `Join the ${ev.last_year[3].value}-strong crew that keeps Festival Rantau running.` },
  { mode: "stall", title: "Apply for a stall", description: ev.highlights[0].body },
];

export function FestivalSection() {
  const openModal = useActionModal();

  return (
    <section id="festival" aria-labelledby="festival-title" className="px-4 py-16 sm:px-8">
      {/* Pasar malam: the field after dark, under string lights. */}
      <div
        className="relative overflow-hidden rounded-[6px] bg-ink text-white ring-2 ring-ink"
        style={{ backgroundImage: `radial-gradient(ellipse at 50% -10%, rgba(249,197,53,0.18), transparent 55%), ${weaveBackground}`, backgroundSize: "auto, 18px 18px" }}
      >
        <SongketDivider />
        <StringLights className="-mt-1" />

        <div className="px-5 pt-4 pb-10 sm:px-10 sm:pb-12">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <SectionHeading n="05" label={`Flagship event, ${ev.edition}`} id="festival-title" dark titleClassName="text-5xl font-extrabold text-gold sm:text-7xl">
                {ev.name}
              </SectionHeading>
              <p className="mt-3 font-display text-2xl text-white italic">{ev.tagline}</p>
            </div>
            <ul className="space-y-2" data-stagger>
              {[
                { Icon: CalendarDays, text: ev.dates.display },
                { Icon: Clock, text: `${ev.hours} (${ev.dates.timezone})` },
                { Icon: MapPin, text: ev.venue },
              ].map(({ Icon, text }) => (
                <li key={text} className="flex items-center gap-3 border-b border-dashed border-gold/40 pb-2 text-white/90">
                  <Icon className="size-4 shrink-0 text-gold" aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
          <p data-reveal="up" className="mt-6 max-w-[68ch] leading-relaxed text-white/80">{ev.description}</p>

          {/* last year, chalked on the gate board */}
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4" data-stagger>
            {ev.last_year.map((s) => (
              <div key={s.label} className="flex flex-col">
                <dt className="text-sm text-white/70">{s.label}</dt>
                <dd data-count className="order-first font-display text-4xl font-bold text-gold tabular-nums">{s.value}</dd>
              </div>
            ))}
          </dl>

          {/* zones as stalls along Jalan Makan */}
          <h3 className="mt-12 font-display text-2xl font-bold">Walk the stalls</h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5" data-stagger>
            {ev.highlights.map((h, i) => {
              const Icon = zoneIcons[i];
              return (
                <li key={h.title} className="group flex flex-col">
                  <Awning a={awnings[i][0]} b={awnings[i][1]} />
                  {/* stall photo: zooms and brightens on hover, like a lit stall */}
                  <div className="relative">
                    <PhotoSlot photo={zonePhotos[i]} className="aspect-[4/3]" sizes="(min-width: 1024px) 220px, (min-width: 640px) 50vw, 100vw" />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/55 to-transparent transition-opacity duration-500 group-hover:opacity-0"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 rounded-b-[3px] bg-[#FFFDF6] px-4 pt-3 pb-5 text-ink">
                    <Icon className="size-6 text-crimson" />
                    <h4 className="font-display text-lg leading-snug font-bold" lang="ms">
                      {h.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-ink-muted">{h.body}</p>
                  </div>
                  <span aria-hidden="true" className="mx-3 h-3 bg-linear-to-b from-[#8A6A4F] to-[#5C4535]" />
                </li>
              );
            })}
          </ul>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1.1fr]" data-stagger>
            {/* programme board */}
            <div className={cn(kain, "bg-white p-5 text-ink ring-0 sm:p-6")}>
              <h3 className="font-display text-2xl font-bold">Programme</h3>
              <Tabs defaultValue="0" className="mt-4 gap-3">
                <TabsList className="h-10 w-full rounded-[4px] bg-[#FBF6EC] p-1 ring-1 ring-ink/12 group-data-horizontal/tabs:h-10">
                  {ev.programme.map((d, i) => (
                    <TabsTrigger
                      key={d.day}
                      value={String(i)}
                      className="rounded-[3px] text-ink data-active:bg-crimson-dark data-active:text-white data-active:shadow-[inset_0_-3px_0_var(--accent-gold)]"
                    >
                      {d.day}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {ev.programme.map((d, i) => (
                  <TabsContent key={d.day} value={String(i)}>
                    <ol className="relative ml-2 border-l-2 border-dotted border-gold">
                      {d.items.map((it) => (
                        <li key={it.time} className="relative grid grid-cols-[4rem_1fr] items-baseline gap-3 py-2.5 pl-5">
                          <span aria-hidden="true" className="absolute top-1/2 -left-[6px] size-2.5 -translate-y-1/2 rotate-45 bg-crimson" />
                          <time className="font-display text-lg font-bold text-crimson tabular-nums">{it.time}</time>
                          <span className="text-sm text-ink">{it.title}</span>
                        </li>
                      ))}
                    </ol>
                    <p className="mt-3 text-xs text-ink-muted">All times UK ({ev.dates.timezone}).</p>
                  </TabsContent>
                ))}
              </Tabs>
            </div>

            <div id="tickets" className="space-y-6">
              <div className={cn(kain, "bg-white p-4 text-ink ring-0")}>
                <div className="overflow-hidden rounded-[3px] border-2 border-ink">
                  <RiversideMapIllustration />
                </div>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-muted" aria-label="Map key">
                  {mapZones.map((z) => (
                    <li key={z.name} className="flex items-center gap-1.5">
                      <span className="size-2.5 rotate-45 ring-1 ring-ink/30" style={{ background: z.color }} />
                      {z.name}
                    </li>
                  ))}
                </ul>
              </div>
              {/* tickets as price tags */}
              <ul className="grid grid-cols-2 gap-3" aria-label="Tickets">
                {ev.tickets.map((t, i) => (
                  <li
                    key={t.type}
                    className={`relative bg-[#FFFDF6] py-3 pr-3 pl-9 text-ink [clip-path:polygon(22px_0,100%_0,100%_100%,22px_100%,0_50%)] ${
                      i % 2 ? "rotate-[1.5deg]" : "-rotate-[1.5deg]"
                    }`}
                  >
                    <span aria-hidden="true" className="absolute top-1/2 left-3 size-2.5 -translate-y-1/2 rounded-full bg-ink ring-2 ring-gold" />
                    <span className="block font-display text-3xl leading-none font-extrabold text-crimson">{t.price}</span>
                    <span className="mt-1 block text-xs leading-snug font-medium">{t.type}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-3" data-reveal="up">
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
