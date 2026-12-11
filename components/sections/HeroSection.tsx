"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useActionModal } from "@/components/ActionModal";
import { HeroWauIllustration } from "@/components/motifs/HeroWauIllustration";
import { content } from "@/lib/content";
import { kain } from "@/lib/songket";

const { about } = content;

export function HeroSection() {
  const openModal = useActionModal();
  const [first, ...rest] = about.tagline.split(", ");

  return (
    <section aria-labelledby="hero-title" className="px-4 pt-10 pb-12 sm:px-8 lg:pt-16">
      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Badge
            variant="outline"
            className="rise h-7 gap-2 rounded-[3px] border-ink/25 bg-white/80 px-2.5 text-xs font-semibold text-ink shadow-[inset_0_-2px_0_var(--accent-gold)]"
          >
            <span aria-hidden="true" className="size-1.5 rotate-45 bg-crimson" />
            Founded {about.founded} • London &amp; {about.chapters.length} UK Chapters
          </Badge>
          <h1
            id="hero-title"
            className="rise mt-5 font-display text-5xl leading-[1.02] font-extrabold tracking-tight text-ink sm:text-6xl xl:text-7xl"
            style={{ animationDelay: "80ms" }}
          >
            {first},
            <br />
            <em className="font-medium text-crimson">{rest.join(", ")}</em>
          </h1>
          <p
            className="rise mt-5 flex items-center gap-3 font-display text-xl font-medium text-ink"
            style={{ animationDelay: "160ms" }}
            lang="ms"
          >
            <span aria-hidden="true" className="h-[3px] w-10 bg-linear-to-r from-[#C9971C] via-gold to-[#FFE59A]" />
            {about.full_name_malay}
          </p>
          <p className="rise mt-3 max-w-[54ch] text-base leading-relaxed text-ink-muted sm:text-lg" style={{ animationDelay: "220ms" }}>
            {about.summary}
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "280ms" }}>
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
        <div className="rise mx-auto w-full max-w-[560px]" style={{ animationDelay: "200ms" }}>
          <HeroWauIllustration
            caption={{ title: "Community Lifelines:", items: ["Welfare Helpline", "Arrival Buddies", "Festival 2027"] }}
          />
        </div>
      </div>

      {/* One woven band, not five floating cards: gold lozenges mark each seam. */}
      <Card className={`mt-14 gap-0 bg-white/85 py-0 ${kain}`}>
        <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {about.key_facts.map((f, i) => (
            <div
              key={f.label}
              className={`relative flex flex-col items-center px-3 py-6 text-center ${i > 0 ? "lg:border-l lg:border-ink/12" : ""} ${
                i === 4 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              {i > 0 && (
                <span aria-hidden="true" className="absolute top-1/2 -left-[5px] hidden size-2.5 -translate-y-1/2 rotate-45 bg-gold ring-2 ring-white lg:block" />
              )}
              <dt className="order-2 text-sm text-ink-muted">{f.label}</dt>
              <dd className="order-1 font-display text-4xl font-bold text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </section>
  );
}
