"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SectionHeading } from "@/components/SectionHeading";
import { songketFieldBackground } from "@/components/motifs/SongketDivider";
import { UKChapterMap } from "@/components/motifs/UKChapterMap";
import { chapterDetails } from "@/data/chapters";
import { content } from "@/lib/content";
import { kain } from "@/lib/songket";
import { cn } from "@/lib/utils";

const { about } = content;

export function AboutSection() {
  const [active, setActive] = useState(about.chapters[0]);

  return (
    <section id="about" aria-labelledby="about-title" className="px-4 py-16 sm:px-8">
      <SectionHeading n="01" label="What is Rantau UK" id="about-title">
        A nationwide kampung across Britain.
      </SectionHeading>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <blockquote className="flex overflow-hidden rounded-[4px] bg-white/85 ring-1 ring-ink/12">
            <span
              aria-hidden="true"
              className="w-3 shrink-0"
              style={{ backgroundImage: songketFieldBackground, backgroundSize: "24px 24px", backgroundPosition: "center" }}
            />
            <p className="p-5 font-display text-lg leading-relaxed text-ink italic">{about.name_meaning}</p>
          </blockquote>
          <p className="max-w-[62ch] leading-relaxed text-ink-muted">{about.description}</p>
          <div className={cn(kain, "grid items-center gap-4 bg-[#FBF6EC] p-4 shadow-[inset_0_0_0_3px_#FBF6EC,inset_0_0_0_4px_rgba(201,151,28,0.5)] sm:grid-cols-[auto_1fr]")}>
            <UKChapterMap active={active} onSelect={setActive} />
            <div className="text-sm leading-relaxed text-ink-muted">
              <p className="font-display text-lg font-bold text-ink">{about.chapters.length} chapters, one network</p>
              <p className="mt-1">
                {about.full_name}. Based in {about.based_in}. Pick a pin or a tab to explore a chapter.
              </p>
            </div>
          </div>
        </div>

        <Tabs value={active} onValueChange={setActive} className="gap-4">
          <TabsList
            aria-label="Regional chapters"
            className="h-auto w-full flex-wrap justify-start gap-1.5 bg-transparent p-0 group-data-horizontal/tabs:h-auto"
          >
            {about.chapters.map((c) => (
              <TabsTrigger
                key={c}
                value={c}
                className="h-9 flex-none rounded-[3px] border-ink/20 bg-white/75 px-3.5 text-ink shadow-none data-active:border-crimson data-active:bg-crimson data-active:text-white data-active:shadow-[inset_0_-3px_0_var(--accent-gold)]"
              >
                {c}
              </TabsTrigger>
            ))}
          </TabsList>
          {about.chapters.map((c) => {
            const d = chapterDetails[c];
            return (
              <TabsContent key={c} value={c}>
                <Card className={`gap-0 py-0 animate-in fade-in-0 duration-300 ${kain}`}>
                  <CardContent className="space-y-5 p-6">
                    <div className="flex items-end justify-between gap-4 border-b border-dashed border-gold pb-4">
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
                    <p className="font-display text-lg leading-relaxed text-ink">{d.highlight}</p>
                    <p className="text-sm leading-relaxed text-ink-muted">{d.context}</p>
                  </CardContent>
                </Card>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
}
