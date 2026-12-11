"use client";

import { Building2, HandHeart, Handshake, Mail, MapPin, Phone, Quote, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useActionModal, type ModalMode } from "@/components/ActionModal";
import { RantauLogo } from "@/components/motifs/RantauLogo";
import { PucukRebung, SongketDivider } from "@/components/motifs/SongketDivider";
import { SectionHeading } from "@/components/SectionHeading";
import { kain } from "@/lib/songket";
import { cn } from "@/lib/utils";
import { content } from "@/lib/content";

const { optional_extras: extras, contact, footer, about } = content;

const actions: { mode: ModalMode; Icon: typeof UserPlus; cta: string }[] = [
  { mode: "member", Icon: UserPlus, cta: "Join for free" },
  { mode: "volunteer", Icon: HandHeart, cta: "Sign up to volunteer" },
  { mode: "affiliate", Icon: Building2, cta: "Affiliate your group" },
  { mode: "partner", Icon: Handshake, cta: "Start a partnership" },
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

        <ul className="mt-10 grid gap-5 md:grid-cols-2" aria-label="Testimonials">
          {extras.testimonials.map((t) => (
            <li key={t.name}>
              <figure className={cn(kain, "relative h-full bg-white p-6 pl-8")}>
                <span aria-hidden="true" className="absolute inset-y-4 left-0 w-1.5 bg-linear-to-b from-[#FFE59A] via-gold to-[#C9971C]" />
                <Quote className="size-7 text-crimson" aria-hidden="true" />
                <blockquote className="mt-3 font-display text-xl leading-snug text-ink">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-semibold text-ink">{t.name}</span>
                  <span className="text-ink-muted">, {t.context}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {extras.get_involved.map((g, i) => {
            const { Icon, mode, cta } = actions[i];
            return (
              <li key={g.title}>
                <Card className={cn(kain, "h-full")}>
                  <CardContent className="flex h-full flex-col gap-3 px-5">
                    <span className="relative grid size-12 place-items-center text-white">
                      <span aria-hidden="true" className="absolute inset-1.5 rotate-45 rounded-[2px] bg-crimson shadow-[inset_0_0_0_2px_var(--accent-crimson),inset_0_0_0_3px_var(--accent-gold)]" />
                      <Icon className="relative size-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-ink">{g.title}</h3>
                    <p className="text-sm leading-relaxed text-ink-muted">{g.body}</p>
                    <Button
                      variant="kain"
                      className="mt-auto h-10"
                      onClick={() => openModal(g.title, g.body, mode)}
                    >
                      {cta}
                    </Button>
                  </CardContent>
                </Card>
              </li>
            );
          })}
        </ul>
      </section>
      </div>

      <footer className="bg-ink text-white">
        <SongketDivider />
        <PucukRebung down />
        <div className="mx-auto grid max-w-[1240px] gap-10 px-4 py-12 sm:px-8 md:grid-cols-[1.3fr_1fr_1fr]">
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
