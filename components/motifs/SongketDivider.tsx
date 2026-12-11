import { cn } from "@/lib/utils";

// One 28x14 songket tile: gold ground, navy diamond lattice, crimson centre, chevron weft.
const tile = `<svg xmlns='http://www.w3.org/2000/svg' width='28' height='14' viewBox='0 0 28 14'>
<rect width='28' height='14' fill='#F9C535'/>
<path d='M0 7L7 0L14 7L7 14Z M14 7L21 0L28 7L21 14Z' fill='none' stroke='#334854' stroke-width='1.4'/>
<path d='M7 4L10 7L7 10L4 7Z' fill='#E04462'/>
<path d='M21 4L24 7L21 10L18 7Z' fill='#334854'/>
<path d='M12 1L14 3L16 1 M12 13L14 11L16 13' fill='none' stroke='#E04462' stroke-width='1.1'/>
</svg>`;

export const songketBackground = `url("data:image/svg+xml,${encodeURIComponent(tile)}")`;

/** Full-width repeating songket strip. */
export function SongketDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("h-3.5 w-full border-y border-ink/30", className)}
      style={{ backgroundImage: songketBackground, backgroundSize: "28px 14px" }}
    />
  );
}
