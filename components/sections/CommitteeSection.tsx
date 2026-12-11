"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/SectionHeading";
import { PortraitPlaceholder } from "@/components/motifs/Craft";
import { clothEdge, clothKepala, Rambu, songketCloth } from "@/components/motifs/SongketDivider";
import { content } from "@/lib/content";

const { committee } = content;

// Silk ground for each member's kain songket.
const grounds = ["#B4243E", "#3B3F8C", "#2F6F4E", "#7A1F3D", "#2E4F63", "#5B3E8A", "#A33A2A", "#2E6E73"];
// Cloths hang to slightly different lengths, like the ones drying in a kampung yard.
const lengths = ["pb-6", "pb-12", "pb-8", "pb-14", "pb-10", "pb-6", "pb-14", "pb-8"];

const BAMBOO =
  "repeating-linear-gradient(90deg, transparent 0 128px, rgba(92,69,53,0.55) 128px 131px, rgba(255,255,255,0.35) 131px 133px, transparent 133px 140px), linear-gradient(180deg, #E8D3A0 0%, #C9A86A 45%, #9C7C45 100%)";

export function CommitteeSection() {
  const strip = useRef<HTMLDivElement>(null);
  // Which ends of the line have more cloth past them, so the fades only show there.
  const [more, setMore] = useState({ left: false, right: true });
  const onScroll = () => {
    const el = strip.current;
    if (!el) return;
    // a little slack: snapping to the first cloth still leaves the strip a few px in
    const left = el.scrollLeft > 16;
    const right = el.scrollLeft < el.scrollWidth - el.clientWidth - 16;
    if (left !== more.left || right !== more.right) setMore({ left, right });
  };

  // Auto-scroll: slide on by one cloth every few seconds, back to the start after the last.
  // It holds while the pointer or keyboard focus is on the strip, for a while after anyone
  // scrolls it themselves, while it's off screen, and stays off for reduced motion.
  const [playing, setPlaying] = useState(true);
  const hold = useRef(false);
  const lastTouched = useRef(0);
  const touched = () => (lastTouched.current = Date.now());

  // Slide along the pole by one cloth (its width plus the gap).
  const step = (dir: 1 | -1) => {
    const el = strip.current;
    const first = el?.querySelector("li");
    if (!el || !first) return;
    el.scrollBy({ left: dir * (first.getBoundingClientRect().width + 24), behavior: "smooth" });
  };
  const move = (dir: 1 | -1) => {
    touched();
    step(dir);
  };

  useEffect(() => {
    const el = strip.current;
    if (!el || !playing || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    const id = window.setInterval(() => {
      if (!visible || hold.current || document.hidden || Date.now() - lastTouched.current < 6000) return;
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 16) el.scrollTo({ left: 0, behavior: "smooth" });
      else step(1);
    }, 3500);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, [playing]);

  return (
    <section id="committee" aria-labelledby="committee-title" className="py-16">
      <div className="flex flex-wrap items-end justify-between gap-6 px-4 sm:px-8">
        <SectionHeading n="04" label={`National committee, term ${committee.term}`} id="committee-title">
          Led by volunteers from across Malaysia &amp; the UK.
        </SectionHeading>
        <div className="flex gap-2">
          <Button
            variant="kain"
            size="icon-lg"
            className="size-11"
            onClick={() => setPlaying((p) => !p)}
            aria-pressed={!playing}
            aria-label={playing ? "Pause automatic scrolling" : "Resume automatic scrolling"}
          >
            {playing ? <Pause /> : <Play />}
          </Button>
          <Button variant="kain" size="icon-lg" className="size-11" onClick={() => move(-1)} aria-label="Previous committee members">
            <ChevronLeft />
          </Button>
          <Button variant="kain" size="icon-lg" className="size-11" onClick={() => move(1)} aria-label="Next committee members">
            <ChevronRight />
          </Button>
        </div>
      </div>

      {/* Every member's kain songket hangs side by side on one long bamboo pole; slide along it to meet them all. */}
      <div className="relative mt-10">
        <div
          ref={strip}
          tabIndex={0}
          role="region"
          aria-label="Committee members. Scroll sideways to see everyone."
          onScroll={onScroll}
          onPointerEnter={(e) => e.pointerType === "mouse" && (hold.current = true)}
          onPointerLeave={() => (hold.current = false)}
          onFocus={() => (hold.current = true)}
          onBlur={() => (hold.current = false)}
          onTouchStart={touched}
          onWheel={touched}
          className="snap-x snap-mandatory scroll-px-4 overflow-x-auto px-4 pb-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crimson sm:scroll-px-8 sm:px-8 [scrollbar-color:var(--accent-gold)_transparent]"
        >
          <div className="relative w-max pt-3">
            {/* one bamboo pole running the whole length of the line */}
            <span
              aria-hidden="true"
              className="absolute top-0 -right-3 -left-3 z-10 h-5 shadow-[0_6px_8px_-4px_rgba(0,0,0,0.45)]"
              style={{ background: BAMBOO }}
            />
            <ul className="flex items-start gap-6 px-2">
              {committee.members.map((m, i) => {
                const ground = grounds[i];
                return (
                  <li key={m.name} className="relative w-[260px] shrink-0 snap-start sm:w-[280px]">
                    <article
                      data-reveal="unfurl"
                      className={`relative flex flex-col text-white shadow-[0_18px_28px_-18px_rgba(0,0,0,0.65)] ${i % 2 ? "rotate-[0.6deg]" : "-rotate-[0.5deg]"} origin-top`}
                      style={{ backgroundImage: songketCloth(ground), backgroundSize: "32px 32px", ["--d" as string]: `${(i % 4) * 140}ms` }}
                    >
                      {/* the fold over the pole, shaded */}
                      <span aria-hidden="true" className="h-4 bg-linear-to-b from-black/45 to-transparent" />
      
                      <div className="relative flex flex-1">
                        <span aria-hidden="true" className="w-3 shrink-0" style={{ backgroundImage: clothEdge(ground), backgroundSize: "12px 12px" }} />
                        <div className={`flex flex-1 flex-col items-center gap-3 px-4 pt-4 ${lengths[i]}`}>
                          <Avatar className="size-24 rounded-[3px] p-1 ring-2 ring-[#E8B83A] after:hidden" style={{ backgroundColor: ground }}>
                            <AvatarFallback className="overflow-hidden rounded-[2px] bg-transparent p-0">
                              <PortraitPlaceholder className="size-full" />
                              <span className="sr-only">Photo placeholder for {m.name}</span>
                            </AvatarFallback>
                          </Avatar>
      
                          {/* woven cartouche: a calm panel so the words read over the pattern */}
                          <div
                            className="w-full px-4 py-4 text-center shadow-[inset_0_0_0_1px_rgba(232,184,58,0.85),inset_0_0_0_4px_var(--g),inset_0_0_0_5px_rgba(232,184,58,0.45)]"
                            style={{ backgroundColor: ground, ["--g" as string]: ground }}
                          >
                            <p className="text-[0.7rem] font-bold tracking-[0.1em] text-[#F3CF6A] uppercase">{m.role}</p>
                            <h3 className="mt-1 font-display text-xl leading-tight font-bold">{m.name}</h3>
                            <p className="mt-1 text-xs text-white/80">
                              {m.hometown} → {m.uk_base}
                            </p>
                            <p className="mt-3 text-sm leading-relaxed text-white/85">{m.bio}</p>
                            <p className="mt-3 border-t border-dashed border-[#E8B83A]/60 pt-3 font-display text-base leading-snug italic">
                              &ldquo;{m.quote}&rdquo;
                            </p>
                          </div>
                        </div>
                        <span aria-hidden="true" className="w-3 shrink-0" style={{ backgroundImage: clothEdge(ground), backgroundSize: "12px 12px" }} />
                      </div>
      
                      {/* kepala kain: gold pucuk rebung band, then the loose fringe */}
                      <span aria-hidden="true" className="h-[2px] bg-[#E8B83A]" />
                      <span aria-hidden="true" className="h-[22px]" style={{ backgroundImage: clothKepala(ground), backgroundSize: "24px 22px" }} />
                      <span aria-hidden="true" className="h-[2px] bg-[#E8B83A]" />
                      <span aria-hidden="true" className="h-3" style={{ backgroundColor: ground }} />
                      <Rambu color={ground} className="absolute -bottom-5 left-0 h-5" />
                    </article>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        {/* soft fades at either end: a hint that the line carries on that way */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-16 bg-linear-to-r from-page to-transparent transition-opacity duration-300 ${more.left ? "opacity-100" : "opacity-0"}`}
        />
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 w-16 bg-linear-to-l from-page to-transparent transition-opacity duration-300 ${more.right ? "opacity-100" : "opacity-0"}`}
        />
      </div>
    </section>
  );
}
