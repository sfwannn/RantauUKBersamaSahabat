"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useActionModal } from "@/components/ActionModal";
import { HeroWauIllustration } from "@/components/motifs/HeroWauIllustration";
import {
  PucukRebung,
  Rambu,
  SongketDivider,
  songketFieldBackground,
  weaveBackground,
} from "@/components/motifs/SongketDivider";
import { content } from "@/lib/content";

const { about } = content;

const WOOD = "linear-gradient(180deg,#B88B5E 0%,#8A6A4F 55%,#5C4535 100%)";
// warp: fine navy threads with a gold thread every 48px
const WARP =
  "repeating-linear-gradient(90deg, rgba(51,72,84,0.45) 0 1px, transparent 1px 8px), repeating-linear-gradient(90deg, transparent 0 47px, #C9971C 47px 48.5px)";
const CLOTH =
  "repeating-linear-gradient(0deg, rgba(51,72,84,0.018) 0 1px, transparent 1px 4px), repeating-linear-gradient(90deg, rgba(51,72,84,0.018) 0 1px, transparent 1px 5px)";

function Selvedge() {
  return (
    <span
      aria-hidden="true"
      className="w-2.5 shrink-0 sm:w-3.5"
      style={{ backgroundImage: songketFieldBackground, backgroundSize: "24px 24px", backgroundPosition: "center" }}
    />
  );
}

export function HeroSection() {
  const openModal = useActionModal();
  const [first, ...rest] = about.tagline.split(", ");

  return (
    <section aria-labelledby="hero-title" className="px-3 pt-8 pb-16 sm:px-8 lg:pt-12">
      {/* The loom: beam, warp threads, then the woven cloth. */}
      <div className="relative">
        <div className="relative z-10 h-5 rounded-full shadow-[0_6px_10px_-6px_rgba(0,0,0,0.5)]" style={{ background: WOOD }}>
          <span aria-hidden="true" className="absolute top-1/2 -left-1 size-7 -translate-y-1/2 rounded-full bg-gold ring-4 ring-[#5C4535]" />
          <span aria-hidden="true" className="absolute top-1/2 -right-1 size-7 -translate-y-1/2 rounded-full bg-gold ring-4 ring-[#5C4535]" />
        </div>
        <div aria-hidden="true" className="relative mx-4 h-14 sm:mx-8" style={{ backgroundImage: WARP }}>
          {/* torak: the shuttle crosses the warp once on load. The full-width track moves,
              so the slide is a transform and never triggers layout. */}
          <span className="loom-shuttle absolute inset-0">
            <svg viewBox="0 0 140 26" className="absolute top-1/2 left-[64%] w-28 -translate-y-1/2 drop-shadow-md sm:w-36">
              <path d="M2 13C20 2 120 2 138 13C120 24 20 24 2 13Z" fill="#8A6A4F" />
              <path d="M22 13C34 7 106 7 118 13C106 19 34 19 22 13Z" fill="#5C4535" />
              <rect x="46" y="9" width="48" height="8" rx="4" fill="#F9C535" />
              <path d="M50 11h40M50 13h40M50 15h40" stroke="#C9971C" strokeWidth="0.8" />
            </svg>
          </span>
        </div>

        <div className="relative mx-4 flex bg-[#FFFDF6] shadow-[0_30px_60px_-40px_rgba(51,72,84,0.55)] sm:mx-8" style={{ backgroundImage: CLOTH }}>
          <Selvedge />
          <div className="grid flex-1 items-center gap-10 px-5 py-10 sm:px-10 sm:py-14 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <Badge
                variant="outline"
                className="rise h-7 gap-2 rounded-[3px] border-ink/25 bg-white px-2.5 text-xs font-semibold text-ink shadow-[inset_0_-2px_0_var(--accent-gold)]"
                style={{ animationDelay: "500ms" }}
              >
                <span aria-hidden="true" className="size-1.5 rotate-45 bg-crimson" />
                Founded {about.founded} • London &amp; {about.chapters.length} UK Chapters
              </Badge>
              <h1
                id="hero-title"
                className="rise mt-5 font-display text-5xl leading-[1.02] font-extrabold tracking-tight text-ink sm:text-6xl xl:text-[4.1rem]"
                style={{ animationDelay: "600ms" }}
              >
                {first},
                <br />
                <em className="font-medium text-crimson">{rest.join(", ")}</em>
              </h1>
              <p className="rise mt-5 flex items-center gap-3 font-display text-xl font-medium text-ink" style={{ animationDelay: "700ms" }} lang="ms">
                <span aria-hidden="true" className="h-[3px] w-10 bg-linear-to-r from-[#C9971C] via-gold to-[#FFE59A]" />
                {about.full_name_malay}
              </p>
              <p className="rise mt-3 max-w-[54ch] text-base leading-relaxed text-ink-muted sm:text-lg" style={{ animationDelay: "760ms" }}>
                {about.summary}
              </p>
              <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "820ms" }}>
                <Button asChild variant="songket" size="lg" className="h-12 px-6 text-base">
                  <a href={about.hero_cta_primary.href}>{about.hero_cta_primary.label}</a>
                </Button>
                <Button
                  variant="kain"
                  size="lg"
                  className="h-12 px-6 text-base"
                  onClick={() => openModal("Join Rantau UK", content.optional_extras.get_involved[0].body, "member")}
                >
                  {about.hero_cta_secondary.label}
                </Button>
              </div>
            </div>
            <div className="rise mx-auto w-full max-w-[520px] lg:rotate-[1.5deg]" style={{ animationDelay: "700ms" }}>
              <HeroWauIllustration
                caption={{ title: "Community Lifelines:", items: ["Welfare Helpline", "Arrival Buddies", "Festival 2027"] }}
              />
            </div>
          </div>
          <Selvedge />
        </div>

        <div className="mx-4 sm:mx-8">
          <SongketDivider />
          <PucukRebung down />
          <Rambu className="mt-0.5" />
        </div>
      </div>

      {/* Key facts woven into a name tape, stitched across the cloth's end. */}
      <div className="relative z-10 mx-auto -mt-2 max-w-5xl -rotate-1 px-2">
        <dl
          data-stagger
          className="grid grid-cols-2 gap-y-4 bg-ink px-6 py-5 text-white shadow-[0_14px_24px_-14px_rgba(0,0,0,0.6)] outline-1 -outline-offset-[6px] outline-gold/60 outline-dashed sm:grid-cols-3 lg:grid-cols-5 [clip-path:polygon(0_0,100%_0,98.6%_50%,100%_100%,0_100%,1.4%_50%)]"
          style={{ backgroundImage: weaveBackground, backgroundSize: "18px 18px" }}
        >
          {about.key_facts.map((f, i) => (
            <div key={f.label} className={`relative flex flex-col items-center text-center ${i === 4 ? "col-span-2 sm:col-span-1" : ""}`}>
              {i > 0 && <span aria-hidden="true" className="absolute top-1/2 -left-1 hidden size-2 -translate-y-1/2 rotate-45 bg-crimson ring-1 ring-gold lg:block" />}
              <dt className="order-2 text-xs text-white/75 sm:text-sm">{f.label}</dt>
              {/* the founding year stays still; the counts count up */}
              <dd data-count={i > 0 || undefined} className="order-1 font-display tabular-nums text-3xl font-bold text-gold sm:text-4xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
