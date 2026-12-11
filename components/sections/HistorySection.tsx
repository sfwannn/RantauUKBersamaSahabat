"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/SectionHeading";
import { HistoryVignette } from "@/components/motifs/HistoryVignette";
import { SongketDivider, songketFieldBackground } from "@/components/motifs/SongketDivider";
import { content } from "@/lib/content";
import { useEdgeRoll } from "@/lib/useEdgeRoll";

const { history } = content;
const CLOTH =
  "repeating-linear-gradient(0deg, rgba(51,72,84,0.018) 0 1px, transparent 1px 4px), repeating-linear-gradient(90deg, rgba(51,72,84,0.018) 0 1px, transparent 1px 5px)";

function WeftStripe() {
  return (
    <span
      aria-hidden="true"
      className="w-2.5 shrink-0 self-stretch"
      style={{ backgroundImage: songketFieldBackground, backgroundSize: "24px 24px", backgroundPosition: "center" }}
    />
  );
}

export function HistorySection() {
  // Edge autoscroll: resting the mouse near either end slides the strip that way.
  const { ref: strip, edge, handlers } = useEdgeRoll("ol > li");
  const move = (dir: 1 | -1) => strip.current?.scrollBy({ left: dir * 360, behavior: "smooth" });

  return (
    <section id="history" aria-labelledby="history-title" className="py-16">
      <div className="flex flex-wrap items-end justify-between gap-6 px-4 sm:px-8">
        <SectionHeading n="02" label="History" id="history-title" titleClassName="max-w-[24ch]">
          {history.intro}
        </SectionHeading>
        <div className="flex gap-2">
          <Button variant="kain" size="icon-lg" className="size-11" onClick={() => move(-1)} aria-label="Unroll to earlier years">
            <ChevronLeft />
          </Button>
          <Button variant="kain" size="icon-lg" className="size-11" onClick={() => move(1)} aria-label="Unroll to later years">
            <ChevronRight />
          </Button>
        </div>
      </div>

      {/* One long cloth, unrolling sideways from a wooden roller. */}
      <div className="relative mt-10 pl-4 sm:pl-8">
        <span
          aria-hidden="true"
          className="absolute top-[-10px] bottom-[-10px] left-1 z-10 w-6 rounded-full shadow-[6px_0_10px_-4px_rgba(0,0,0,0.4)] sm:left-5"
          style={{ background: "linear-gradient(90deg,#5C4535,#B88B5E 45%,#8A6A4F)" }}
        />
        <div
          ref={strip}
          tabIndex={0}
          role="region"
          aria-label="History timeline. Scroll sideways to unroll the years."
          {...handlers}
          className="snap-x snap-mandatory overflow-x-auto pb-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson [scrollbar-color:var(--accent-gold)_transparent]"
        >
          <div className="w-max bg-[#FFFDF6] shadow-[0_24px_40px_-30px_rgba(51,72,84,0.6)]" style={{ backgroundImage: CLOTH }}>
            <SongketDivider />
            <ol className="flex" data-stagger>
              {history.milestones.map((m, i) => (
                <li key={m.year} className="flex snap-start">
                  <article className="flex w-[290px] flex-col gap-3 px-6 pt-6 pb-7 sm:w-[330px]">
                    <div className="flex items-center gap-3">
                      <span aria-hidden="true" className={`size-3 rotate-45 ${i % 2 ? "bg-gold" : "bg-crimson"}`} />
                      <span className="font-display text-5xl leading-none font-extrabold text-ink">{m.year}</span>
                    </div>
                    <div className="overflow-hidden rounded-[2px] border-2 border-ink shadow-[0_0_0_3px_#FFFDF6,0_0_0_4px_rgba(201,151,28,0.7)]">
                      <HistoryVignette year={m.year} label={`Illustration: ${m.image_prompt.split(",")[0]}`} />
                    </div>
                    <h3 className="mt-1 font-display text-xl leading-snug font-bold text-ink">{m.title}</h3>
                    <p className="text-sm leading-relaxed text-ink-muted">{m.body}</p>
                    <p className="mt-auto pt-2 font-display text-xs text-ink-muted/80 italic">From the Rantau archive (illustration)</p>
                  </article>
                  <WeftStripe />
                </li>
              ))}
              <li className="flex snap-start">
                <div className="flex w-[260px] flex-col justify-center gap-3 px-8 py-10">
                  <p className="font-display text-2xl leading-snug font-bold text-ink">The cloth is still on the loom.</p>
                  <a href="#festival" className="font-semibold text-crimson underline decoration-gold decoration-2 underline-offset-4">
                    Next: Festival Rantau 2027
                  </a>
                </div>
              </li>
            </ol>
            <SongketDivider />
          </div>
        </div>
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-linear-to-l from-page to-transparent" />
        {/* cue that shows which way the cloth is unrolling */}
        {([-1, 1] as const).map((d) => (
          <span
            key={d}
            aria-hidden="true"
            className={`pointer-events-none absolute top-1/2 z-20 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-ink text-gold shadow-[inset_0_0_0_2px_var(--ink-primary),inset_0_0_0_3.5px_var(--accent-gold),0_8px_16px_-6px_rgba(0,0,0,0.5)] transition-opacity duration-300 ${
              d < 0 ? "left-10 sm:left-14" : "right-4"
            } ${edge === d ? "opacity-100" : "opacity-0"}`}
          >
            {d < 0 ? <ChevronLeft className="size-5" /> : <ChevronRight className="size-5" />}
          </span>
        ))}
      </div>
    </section>
  );
}
