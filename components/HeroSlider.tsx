"use client";

import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export type Slide = { node: ReactNode; title: string; text: string };

/**
 * Cross-fading slider. A gold thread fills under the caption; when it is fully
 * woven the next slide shows. The thread's animationend drives autoplay, so
 * pausing (hover, focus, button) and reduced motion need no timers.
 */
export function HeroSlider({ slides, interval = 6500, label }: { slides: Slide[]; interval?: number; label: string }) {
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const [stopped, setStopped] = useState(false);
  const go = (d: number) => setIndex((i) => (i + d + slides.length) % slides.length);
  const paused = held || stopped;
  const current = slides[index];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="grid overflow-hidden">
        {slides.map((s, i) => (
          <div
            key={s.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${s.title}`}
            aria-hidden={i !== index}
            inert={i !== index}
            className={cn(
              "[grid-area:1/1] transition-opacity duration-1000 ease-in-out",
              i === index ? "z-10 opacity-100" : "opacity-0"
            )}
          >
            <div className={cn("size-full", i === index && "kenburns")} style={{ animationDuration: `${interval + 1000}ms` }}>
              {s.node}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t-2 border-gold bg-white px-3 pt-3 pb-2.5">
        <p key={index} className="rise text-center" aria-live={paused ? "polite" : "off"}>
          <span className="font-display text-base font-bold text-ink">{current.title}</span>
          <span className="mt-0.5 block text-sm text-ink-muted">{current.text}</span>
        </p>

        <div className="mt-2.5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous slide"
            className="grid size-8 shrink-0 place-items-center rounded-[3px] text-ink shadow-[inset_0_0_0_1px_rgba(51,72,84,0.3),inset_0_-2px_0_var(--accent-gold)] hover:bg-[#FBF6EC] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>

          {/* one thread per slide; the current one fills like weft being beaten in */}
          <ol className="flex flex-1 items-center gap-1.5">
            {slides.map((s, i) => (
              <li key={s.title} className="flex-1">
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show slide ${i + 1}: ${s.title}`}
                  aria-current={i === index}
                  className="block w-full py-2 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-crimson"
                >
                  <span className="relative block h-[3px] overflow-hidden rounded-full bg-ink/15">
                    {i < index && <span className="absolute inset-0 bg-gold" />}
                    {i === index && (
                      <span
                        key={index}
                        className="thread-fill absolute inset-0 bg-linear-to-r from-[#C9971C] via-gold to-crimson"
                        style={{ animationDuration: `${interval}ms`, animationPlayState: paused ? "paused" : "running" }}
                        onAnimationEnd={() => go(1)}
                      />
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next slide"
            className="grid size-8 shrink-0 place-items-center rounded-[3px] text-ink shadow-[inset_0_0_0_1px_rgba(51,72,84,0.3),inset_0_-2px_0_var(--accent-gold)] hover:bg-[#FBF6EC] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setStopped((v) => !v)}
            aria-label={stopped ? "Play slideshow" : "Pause slideshow"}
            className="grid size-8 shrink-0 place-items-center rounded-[3px] bg-ink text-gold hover:bg-crimson focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            {stopped ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </div>
  );
}
