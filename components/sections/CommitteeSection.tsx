import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
  return (
    <section id="committee" aria-labelledby="committee-title" className="px-4 py-16 sm:px-8">
      <SectionHeading n="04" label={`National committee, term ${committee.term}`} id="committee-title">
        Led by volunteers from across Malaysia &amp; the UK.
      </SectionHeading>
      <p className="mt-3 max-w-[60ch] text-ink-muted">{committee.intro}</p>

      {/* Each member's kain songket is hung over a bamboo pole to dry. */}
      <ul className="mt-12 grid items-start gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {committee.members.map((m, i) => {
          const ground = grounds[i];
          return (
            <li key={m.name} className="relative pt-3">
              {/* bamboo pole: each item draws its stretch, so the pole runs across the whole row */}
              <span
                aria-hidden="true"
                className="absolute top-0 -right-3 -left-3 z-10 h-5 shadow-[0_6px_8px_-4px_rgba(0,0,0,0.45)]"
                style={{ background: BAMBOO }}
              />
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
    </section>
  );
}
