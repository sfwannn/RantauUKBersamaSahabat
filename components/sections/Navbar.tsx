"use client";

import { Button } from "@/components/ui/button";
import { useActionModal } from "@/components/ActionModal";
import { RantauLogo } from "@/components/motifs/RantauLogo";
import { SongketDivider } from "@/components/motifs/SongketDivider";
import { content } from "@/lib/content";

const links = [
  { href: "#about", label: "About" },
  { href: "#history", label: "History" },
  { href: "#vision", label: "Vision" },
  { href: "#committee", label: "Committee" },
  { href: "#festival", label: content.flagship_event.name },
];

export function Navbar() {
  const openModal = useActionModal();
  const join = content.optional_extras.get_involved[0];

  return (
    <>
      <div className="bg-ink px-4 py-2 text-center text-[0.7rem] font-semibold tracking-[0.12em] text-gold uppercase sm:text-xs">
        Demo content — fictional organisation • WEB &apos;26 hackathon • All times UK (Europe/London)
      </div>
      <SongketDivider />
      <header className="sticky top-0 z-40 border-b border-subtle bg-page/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <a href="#top" className="rounded-md focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none" aria-label="Rantau UK, back to top">
            <RantauLogo />
          </a>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-sm font-medium text-ink">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="underline-offset-8 decoration-gold decoration-2 hover:underline focus-visible:underline focus-visible:outline-none">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="lg"
              className="hidden rounded-full border-ink/30 bg-white/60 px-4 sm:inline-flex"
              onClick={() => openModal("Join Rantau UK", join.body, "member")}
            >
              Join Free
            </Button>
            <Button asChild size="lg" className="rounded-full bg-crimson px-4 text-white hover:bg-crimson-dark">
              <a href="#festival">Get Tickets</a>
            </Button>
          </div>
        </div>
        <nav aria-label="Sections" className="border-t border-subtle lg:hidden">
          <ul className="mx-auto flex max-w-[1240px] gap-5 overflow-x-auto px-4 py-2 text-sm font-medium whitespace-nowrap text-ink sm:px-8">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-crimson">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}
