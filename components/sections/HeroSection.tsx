"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useActionModal } from "@/components/ActionModal";
import { HeroWauIllustration } from "@/components/motifs/HeroWauIllustration";
import { content } from "@/lib/content";

const { about } = content;

export function HeroSection() {
  const openModal = useActionModal();
  const [first, ...rest] = about.tagline.split(", ");

  return (
    <section aria-labelledby="hero-title" className="px-4 pt-10 pb-12 sm:px-8 lg:pt-16">
      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Badge variant="outline" className="rise h-7 rounded-full border-ink/25 bg-white/70 px-3 text-xs text-ink">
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
          <p className="rise mt-5 font-display text-xl font-medium text-ink" style={{ animationDelay: "160ms" }} lang="ms">
            {about.full_name_malay}
          </p>
          <p className="rise mt-3 max-w-[54ch] text-base leading-relaxed text-ink-muted sm:text-lg" style={{ animationDelay: "220ms" }}>
            {about.summary}
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "280ms" }}>
            <Button asChild size="lg" className="h-12 rounded-full bg-crimson px-6 text-base text-white hover:bg-crimson-dark">
              <a href={about.hero_cta_primary.href}>{about.hero_cta_primary.label}</a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-12 rounded-full border-ink/30 bg-white/70 px-6 text-base"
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

      <dl className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {about.key_facts.map((f, i) => (
          <Card
            key={f.label}
            className={`items-center gap-1 rounded-xl border-0 bg-white/80 py-5 text-center ring-subtle ${i === 4 ? "col-span-2 sm:col-span-1" : ""}`}
          >
            <dt className="order-2 text-sm text-ink-muted">{f.label}</dt>
            <dd className="order-1 font-display text-4xl font-bold text-ink">{f.value}</dd>
          </Card>
        ))}
      </dl>
    </section>
  );
}
