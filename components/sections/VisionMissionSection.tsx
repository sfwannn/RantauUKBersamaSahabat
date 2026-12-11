import { HeartHandshake, Link2, Sparkles, Sprout } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { SongketMotif } from "@/components/motifs/Craft";
import { PucukRebungColumn, SongketDivider, songketFieldBackground, weaveBackground } from "@/components/motifs/SongketDivider";
import { content } from "@/lib/content";

const { vision_mission: vm } = content;

// Each commitment is paired with a songket motif whose meaning echoes it.
const motifs = [
  { icon: Link2, motif: "awan-larat", name: "Awan larat", gloss: "an unbroken scroll of cloud" },
  { icon: HeartHandshake, motif: "tampuk-manggis", name: "Tampuk manggis", gloss: "the calyx that holds the fruit" },
  { icon: Sparkles, motif: "bunga-tabur", name: "Bunga tabur", gloss: "flowers scattered across the cloth" },
  { icon: Sprout, motif: "pucuk-rebung", name: "Pucuk rebung", gloss: "bamboo shoots, always growing" },
] as const;

function Fringe({ side }: { side: "left" | "right" }) {
  return (
    <span
      aria-hidden="true"
      className="w-5 shrink-0 self-stretch"
      style={{
        backgroundImage: "repeating-linear-gradient(0deg, #334854 0 1.5px, transparent 1.5px 5px)",
        maskImage: `linear-gradient(${side === "left" ? "to left" : "to right"}, #000 50%, transparent)`,
      }}
    />
  );
}

export function VisionMissionSection() {
  return (
    <section id="vision" aria-labelledby="vision-title" className="px-4 py-16 sm:px-8">
      <SectionHeading n="03" label="Vision, mission & values" id="vision-title">
        What anchors our community.
      </SectionHeading>

      {/* A sarong spread flat: kepala kain (head panel) beside badan kain (body). */}
      <div data-reveal="up" className="mt-10 overflow-hidden rounded-[4px] ring-2 ring-ink">
        <SongketDivider />
        <div className="grid md:grid-cols-[0.9fr_1.1fr]">
          <div className="flex bg-crimson text-white">
            <PucukRebungColumn className="shrink-0" />
            <div className="flex-1 px-6 py-10 sm:px-10">
              <h3 className="font-display text-lg text-gold italic">Our vision</h3>
              <p className="mt-3 font-display text-2xl leading-snug font-medium sm:text-3xl">{vm.vision}</p>
            </div>
            <PucukRebungColumn flip className="shrink-0" />
          </div>
          <div className="bg-ink px-6 py-10 text-white sm:px-10" style={{ backgroundImage: weaveBackground, backgroundSize: "18px 18px" }}>
            <h3 className="font-display text-lg text-gold italic">Our mission</h3>
            <p className="mt-3 max-w-[32ch] font-display text-2xl leading-snug font-medium sm:text-3xl">{vm.mission}</p>
          </div>
        </div>
        <SongketDivider />
      </div>

      {/* Pattern book: a two-page spread of motifs. */}
      <h3 className="mt-16 font-display text-xl font-bold text-ink">Core commitments</h3>
      <div className="relative mt-4 grid rounded-[4px] bg-[#FFFDF6] shadow-[0_20px_40px_-28px_rgba(51,72,84,0.6)] ring-1 ring-ink/15 md:grid-cols-2">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-16 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(51,72,84,0.12)_48%,rgba(51,72,84,0.22)_50%,rgba(51,72,84,0.12)_52%,transparent)] md:block"
        />
        {[0, 1].map((page) => (
          <ul key={page} data-stagger className="grid gap-0 sm:grid-cols-2">
            {vm.commitments.slice(page * 2, page * 2 + 2).map((c, j) => {
              const m = motifs[page * 2 + j];
              const Icon = m.icon;
              return (
                <li key={c.title} className={`flex flex-col gap-2 p-7 ${j === 0 ? "sm:border-r sm:border-dotted sm:border-gold" : ""}`}>
                  <SongketMotif name={m.motif} className="size-20" />
                  <p className="font-display text-sm text-ink-muted italic" lang="ms">
                    {m.name}: {m.gloss}
                  </p>
                  <h4 className="mt-1 flex items-center gap-2 font-display text-xl font-bold text-ink">
                    <Icon className="size-4 text-crimson" aria-hidden="true" />
                    {c.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-ink-muted">{c.body}</p>
                </li>
              );
            })}
          </ul>
        ))}
      </div>

      {/* Values as selendang sashes, hung at staggered lengths. */}
      <h3 className="mt-16 font-display text-xl font-bold text-ink">Cultural pillars</h3>
      <ul className="mt-5 space-y-4">
        {vm.values.map((v, i) => (
          <li key={v.name} data-reveal={i % 2 ? "right" : "left"} className={["md:mr-[14%]", "md:mx-[7%]", "md:ml-[14%]"][i]}>
            <div className="flex shadow-[0_10px_18px_-12px_rgba(51,72,84,0.6)]">
              <Fringe side="left" />
              <span aria-hidden="true" className="w-3 shrink-0" style={{ backgroundImage: songketFieldBackground, backgroundSize: "24px 24px" }} />
              <div className="flex flex-1 flex-wrap items-baseline gap-x-6 gap-y-1 bg-gold px-6 py-4 text-ink">
                <p className="font-display text-3xl font-extrabold" lang="ms">
                  {v.name}
                </p>
                <p className="text-base font-medium">{v.meaning}</p>
              </div>
              <span aria-hidden="true" className="w-3 shrink-0" style={{ backgroundImage: songketFieldBackground, backgroundSize: "24px 24px" }} />
              <Fringe side="right" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
