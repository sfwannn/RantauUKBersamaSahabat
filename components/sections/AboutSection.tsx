"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SectionHeading } from "@/components/SectionHeading";
import { Hoop, Spool } from "@/components/motifs/Craft";
import { UKChapterMap } from "@/components/motifs/UKChapterMap";
import { PhotoSlot } from "@/components/PhotoSlot";
import { chapterDetails } from "@/data/chapters";
import { chapterPhotos } from "@/data/photos";
import { content } from "@/lib/content";
import { kain } from "@/lib/songket";
import { cn } from "@/lib/utils";

const { about } = content;

// One thread colour per chapter spool.
const threads = ["#E04462", "#334854", "#F9C535", "#7A1F3D", "#3F7F8C", "#5B3E8A", "#2F7A55"];

export function AboutSection() {
  const [active, setActive] = useState(about.chapters[0]);
  const activeIndex = about.chapters.indexOf(active);

  return (
    <section id="about" aria-labelledby="about-title" className="px-4 py-16 sm:px-8">
      <SectionHeading n="01" label="What is Rantau UK" id="about-title">
        A nationwide kampung across Britain.
      </SectionHeading>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div className="space-y-8">
          {/* hang tag on a thread */}
          <div className="relative pl-6" data-reveal="left">
            <svg aria-hidden="true" viewBox="0 0 40 60" className="absolute top-2 -left-1 h-14 w-9">
              <path d="M30 26C10 24 4 6 18 4s14 18 2 30" fill="none" stroke="#C9971C" strokeWidth="1.6" />
            </svg>
            <figure
              className="relative bg-white py-5 pr-6 pl-12 shadow-[0_12px_24px_-16px_rgba(51,72,84,0.55)] [clip-path:polygon(28px_0,100%_0,100%_100%,28px_100%,0_calc(100%-28px),0_28px)]"
            >
              <span aria-hidden="true" className="absolute top-1/2 left-4 size-3.5 -translate-y-1/2 rounded-full bg-page ring-2 ring-gold" />
              <figcaption className="font-display text-sm text-ink-muted italic" lang="ms">
                merantau (v.)
              </figcaption>
              <blockquote className="mt-1 font-display text-lg leading-relaxed text-ink">{about.name_meaning}</blockquote>
            </figure>
          </div>

          <p data-reveal="up" className="max-w-[60ch] leading-relaxed text-ink-muted">{about.description}</p>

          <div data-reveal="up" className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
            <Hoop className="w-56 shrink-0 sm:w-64">
              <UKChapterMap active={active} onSelect={setActive} className="h-[82%] w-auto" />
            </Hoop>
            <p className="max-w-[28ch] text-center text-sm leading-relaxed text-ink-muted sm:text-left">
              <span className="block font-display text-lg font-bold text-ink">Stitched across Britain</span>
              {about.full_name}. Based in {about.based_in}.
            </p>
          </div>
        </div>

        {/* Tab values are indexes: chapter names have spaces and "&", which make invalid element ids. */}
        <Tabs value={String(activeIndex)} onValueChange={(v) => setActive(about.chapters[Number(v)])} className="gap-0" data-reveal="right">
          <p className="font-display text-lg text-ink-muted italic">Pick a spool: {about.chapters.length} regional chapters</p>
          {/* spool rack */}
          <div className="relative mt-4">
            <TabsList
              aria-label="Regional chapters"
              className="relative z-10 grid h-auto w-full grid-cols-7 items-end gap-1 bg-transparent p-0 group-data-horizontal/tabs:h-auto max-sm:flex max-sm:overflow-x-auto"
            >
              {about.chapters.map((c, i) => (
                <TabsTrigger
                  key={c}
                  value={String(i)}
                  className="group h-auto flex-col gap-1 rounded-[3px] border-0 bg-transparent px-1 pt-2 pb-3 text-ink shadow-none data-active:bg-transparent data-active:shadow-none max-sm:min-w-20"
                >
                  <Spool
                    color={threads[i]}
                    className="size-auto h-16 w-12 transition-transform duration-300 group-data-[state=active]:-translate-y-2 group-data-[state=active]:drop-shadow-[0_8px_6px_rgba(0,0,0,0.25)]"
                  />
                  <span className="text-[0.7rem] leading-tight font-semibold whitespace-normal group-data-[state=active]:text-crimson">
                    {c}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>
            <div aria-hidden="true" className="absolute inset-x-0 top-[38px] h-2.5 rounded-full bg-linear-to-b from-[#B88B5E] to-[#5C4535] max-sm:hidden" />
          </div>

          {about.chapters.map((c, i) => {
            const d = chapterDetails[c];
            return (
              <TabsContent key={c} value={String(i)} className="mt-4">
                {/* the thread runs down from the chosen spool into its swatch */}
                <div className={cn(kain, "group overflow-hidden bg-white animate-in fade-in-0 slide-in-from-top-1 duration-300")}>
                  <div
                    aria-hidden="true"
                    className="h-4"
                    style={{
                      backgroundColor: threads[activeIndex],
                      backgroundImage:
                        "repeating-linear-gradient(90deg, rgba(255,255,255,0.25) 0 2px, transparent 2px 7px), repeating-linear-gradient(0deg, rgba(0,0,0,0.12) 0 1px, transparent 1px 4px)",
                    }}
                  />
                  <PhotoSlot photo={chapterPhotos[i]} className="aspect-[16/7]" sizes="(min-width: 1024px) 600px, 100vw" />
                  <div className="space-y-5 p-6">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="font-display text-sm text-ink-muted italic">Regional chapter</p>
                        <h3 className="font-display text-3xl font-bold text-ink">{c}</h3>
                      </div>
                      <p className="shrink-0 text-right">
                        <span className="block font-display text-4xl leading-none font-bold text-crimson">{d.societies}</span>
                        <span className="text-xs text-ink-muted">societies</span>
                      </p>
                    </div>
                    <div>
                      <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-ink-muted">
                        <MapPin className="size-3.5 text-crimson" aria-hidden="true" /> Hub cities
                      </p>
                      <ul className="flex flex-wrap gap-1.5">
                        {d.hubs.map((h) => (
                          <li key={h}>
                            <Badge variant="outline" className="h-7 rounded-[3px] border-ink/20 bg-[#FBF6EC] px-3 text-sm text-ink">
                              {h}
                            </Badge>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="border-t border-dashed border-gold pt-4 font-display text-lg leading-relaxed text-ink">{d.highlight}</p>
                    <p className="text-sm leading-relaxed text-ink-muted">{d.context}</p>
                  </div>
                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
}
