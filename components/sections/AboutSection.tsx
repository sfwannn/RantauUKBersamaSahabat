"use client";

import { useState } from "react";
import { MapPin, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UKChapterMap } from "@/components/motifs/UKChapterMap";
import { chapterDetails } from "@/data/chapters";
import { content } from "@/lib/content";

const { about } = content;

export function AboutSection() {
  const [active, setActive] = useState(about.chapters[0]);

  return (
    <section id="about" aria-labelledby="about-title" className="px-4 py-16 sm:px-8">
      <p className="kicker">01 / What is Rantau UK</p>
      <h2 id="about-title" className="section-title mt-2">
        A nationwide kampung across Britain.
      </h2>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <blockquote className="rounded-r-xl border-l-4 border-gold bg-white/80 p-5 font-display text-lg leading-relaxed text-ink italic">
            {about.name_meaning}
          </blockquote>
          <p className="max-w-[62ch] leading-relaxed text-ink-muted">{about.description}</p>
          <div className="grid items-center gap-4 rounded-2xl border border-subtle bg-[#FBF6EC] p-4 sm:grid-cols-[auto_1fr]">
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
          <TabsList aria-label="Regional chapters" className="h-auto w-full flex-wrap group-data-horizontal/tabs:h-auto justify-start gap-1.5 bg-transparent p-0">
            {about.chapters.map((c) => (
              <TabsTrigger
                key={c}
                value={c}
                className="h-9 flex-none rounded-full border-ink/20 bg-white/70 px-3.5 text-ink data-active:border-crimson data-active:bg-crimson data-active:text-white"
              >
                {c}
              </TabsTrigger>
            ))}
          </TabsList>
          {about.chapters.map((c) => {
            const d = chapterDetails[c];
            return (
              <TabsContent key={c} value={c}>
                <Card className="gap-0 py-0 ring-subtle animate-in fade-in-0 duration-300">
                  <CardContent className="space-y-5 p-6">
                    <div>
                      <p className="text-xs font-semibold text-ink-muted">Regional chapter</p>
                      <h3 className="font-display text-3xl font-bold text-ink">{c}</h3>
                    </div>
                    <div>
                      <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
                        <MapPin className="size-3.5 text-crimson" aria-hidden="true" /> Hub cities
                      </p>
                      <ul className="flex flex-wrap gap-1.5">
                        {d.hubs.map((h) => (
                          <li key={h}>
                            <Badge variant="outline" className="h-7 rounded-full border-ink/20 px-3 text-sm text-ink">
                              {h}
                            </Badge>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="font-display text-lg leading-relaxed text-ink">{d.highlight}</p>
                    <p className="flex items-start gap-2 rounded-lg bg-accent p-3 text-sm text-ink">
                      <Users className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold">{d.societies} affiliated societies.</strong> {d.context}
                      </span>
                    </p>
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
