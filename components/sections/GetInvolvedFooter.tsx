"use client";

import { Building2, HandHeart, Handshake, Mail, MapPin, Phone, Quote, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useActionModal, type ModalMode } from "@/components/ActionModal";
import { RantauLogo } from "@/components/motifs/RantauLogo";
import { PucukRebung, SongketDivider, weaveBackground } from "@/components/motifs/SongketDivider";
import { Hoop } from "@/components/motifs/Craft";
import { SectionHeading } from "@/components/SectionHeading";
import { content } from "@/lib/content";

const { optional_extras: extras, contact, footer, about } = content;

const actions: { mode: ModalMode; Icon: typeof UserPlus; cta: string }[] = [
  { mode: "member", Icon: UserPlus, cta: "Join for free" },
  { mode: "volunteer", Icon: HandHeart, cta: "Sign up to volunteer" },
  { mode: "affiliate", Icon: Building2, cta: "Affiliate your group" },
  { mode: "partner", Icon: Handshake, cta: "Start a partnership" },
];

// md+: different bottom padding so the ribbons hang at different lengths
const ribbons = [
  { cls: "border-gold/70 bg-crimson text-white", dark: true, drop: "md:pb-14" },
  { cls: "border-gold/70 bg-ink text-white", dark: true, drop: "md:pb-24" },
  { cls: "border-ink/40 bg-gold text-ink", dark: false, drop: "md:pb-16" },
  { cls: "border-gold/70 bg-[#3F7F8C] text-white", dark: true, drop: "md:pb-28" },
];

const socials = [
  { network: "Instagram", handle: contact.social.instagram },
  { network: "TikTok", handle: contact.social.tiktok },
  { network: "Facebook", handle: contact.social.facebook },
  { network: "LinkedIn", handle: contact.social.linkedin },
];

export function GetInvolvedFooter() {
  const openModal = useActionModal();

  return (
    <>
      <div className="mx-auto max-w-[1240px] border-x border-subtle bg-white/35">
      <section id="join" aria-labelledby="join-title" className="px-4 py-16 sm:px-8">
        <SectionHeading n="06" label="Get involved" id="join-title">
          Find your people here.
        </SectionHeading>

        <div className="mt-12 flex flex-col-reverse gap-16">
          {/* voices, embroidered in hoops */}
          <ul className="flex flex-col items-center gap-10 sm:flex-row sm:items-start sm:justify-center sm:gap-20" aria-label="Testimonials">
            {extras.testimonials.map((t, i) => (
              <li key={t.name} data-reveal="up" className={i % 2 ? "sm:mt-20" : ""} style={{ ["--d" as string]: `${i * 160}ms` }}>
                <Hoop className="w-72 sm:w-80">
                  <figure className="px-10 text-center">
                    <Quote className="mx-auto size-5 text-crimson" aria-hidden="true" />
                    <blockquote className="mt-2 font-display text-[0.95rem] leading-snug text-ink sm:text-base">&ldquo;{t.quote}&rdquo;</blockquote>
                    <figcaption className="mt-3 text-xs">
                      <span className="font-semibold text-ink">{t.name}</span>
                      <span className="block text-ink-muted">{t.context}</span>
                    </figcaption>
                  </figure>
                </Hoop>
              </li>
            ))}
          </ul>

          {/* ways in, as ribbons hanging from a songket rail */}
          <div>
            <SongketDivider className="rounded-full" />
            <ul className="grid items-start gap-5 px-4 sm:grid-cols-2 lg:grid-cols-4" data-stagger>
              {extras.get_involved.map((g, i) => {
                const { Icon, mode, cta } = actions[i];
                const r = ribbons[i];
                return (
                  <li key={g.title}>
                    <div
                      className={`flex flex-col gap-3 border-x-4 px-4 pt-5 pb-12 ${r.cls} ${r.drop} [clip-path:polygon(0_0,100%_0,100%_100%,50%_calc(100%-26px),0_100%)]`}
                      style={{ backgroundImage: weaveBackground, backgroundSize: "18px 18px" }}
                    >
                      <Icon className="size-6" aria-hidden="true" />
                      <h3 className="font-display text-lg leading-tight font-bold">{g.title}</h3>
                      <p className="text-sm leading-relaxed opacity-85">{g.body}</p>
                      <Button
                        variant={r.dark ? "kainDark" : "kain"}
                        className="mt-auto h-10 whitespace-normal"
                        onClick={() => openModal(g.title, g.body, mode)}
                      >
                        {cta}
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>      </section>
      </div>

      <footer className="bg-ink text-white">
        <SongketDivider />
        <PucukRebung down />
        <div className="mx-auto grid max-w-[1240px] gap-10 px-4 py-12 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr]" data-stagger>
          <div className="space-y-4">
            <RantauLogo inverted />
            <p className="max-w-[44ch] text-sm leading-relaxed text-white/75">{about.summary}</p>
            <p className="inline-block rounded-[3px] bg-gold px-3 py-1 text-xs font-bold text-ink">
              Demo content — fictional organisation
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-gold">Contact</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-white/85">
              {[contact.email, contact.festival_email].map((e) => (
                <li key={e} className="flex items-center gap-2">
                  <Mail className="size-4 text-gold" aria-hidden="true" />
                  {e}
                </li>
              ))}
              <li className="flex items-center gap-2">
                <Phone className="size-4 text-gold" aria-hidden="true" />
                Helpline {contact.helpline}
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                {contact.address}
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-gold">Follow (demo handles)</h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              {socials.map((s) => (
                <li key={s.network}>
                  <a href="#" className="group inline-flex gap-2 text-white/85 hover:text-white focus-visible:underline focus-visible:outline-none">
                    <span className="w-20 text-white/55">{s.network}</span>
                    <span className="underline-offset-4 group-hover:underline">{s.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Separator className="bg-white/15" />
        <p className="mx-auto max-w-[1240px] px-4 py-5 text-xs text-white/65 sm:px-8">{footer.text}</p>
      </footer>
    </>
  );
}
