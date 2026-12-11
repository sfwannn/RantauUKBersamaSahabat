import { cn } from "@/lib/utils";

// Benang emas: gold thread with a light sheen, used in every songket tile.
const GOLD = `<linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#FFE59A'/><stop offset='.5' stop-color='#F9C535'/><stop offset='1' stop-color='#C9971C'/></linearGradient>`;

const svg = (w: number, h: number, body: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'><defs>${GOLD}</defs>${body}</svg>`
  )}")`;

/** Band tile: navy silk, alternating solid and outlined gold lozenges, crimson hearts. 32x20. */
export const songketBackground = svg(
  32,
  20,
  `<rect width='32' height='20' fill='#334854'/>
   <rect y='1' width='32' height='1.2' fill='url(#g)'/><rect y='17.8' width='32' height='1.2' fill='url(#g)'/>
   <path d='M16 3.6L22.4 10L16 16.4L9.6 10Z' fill='url(#g)'/>
   <path d='M16 6.6L19.4 10L16 13.4L12.6 10Z' fill='#E04462'/>
   <path d='M16 8.7L17.3 10L16 11.3L14.7 10Z' fill='#FFE59A'/>
   <path d='M0 4.2L5.8 10L0 15.8M32 4.2L26.2 10L32 15.8' fill='none' stroke='url(#g)' stroke-width='1.3'/>
   <circle cx='0' cy='10' r='1.3' fill='#E04462'/><circle cx='32' cy='10' r='1.3' fill='#E04462'/>`
);

/** All-over lattice: gold diamond trellis on navy with crimson knots. 24x24. For frames. */
export const songketFieldBackground = svg(
  24,
  24,
  `<rect width='24' height='24' fill='#334854'/>
   <path d='M0 12L12 0L24 12L12 24Z' fill='none' stroke='url(#g)' stroke-width='1.4'/>
   <path d='M12 8L16 12L12 16L8 12Z' fill='url(#g)'/>
   <circle cx='12' cy='12' r='1.4' fill='#E04462'/>
   <path d='M0 0l2 2-2 2M24 0l-2 2 2 2M0 24l2-2-2-2M24 24l-2-2 2-2' fill='#E04462'/>`
);

/** Faint gold weave for the navy kepala kain panel. 18x18. */
export const weaveBackground = svg(
  18,
  18,
  `<path d='M0 9L9 0L18 9L9 18Z' fill='none' stroke='#F9C535' stroke-opacity='.13' stroke-width='.8'/>
   <circle cx='9' cy='9' r='.9' fill='#F9C535' fill-opacity='.22'/>`
);

/** Bunga tabur: scattered woven clove flowers for the page body. 72x72. */
export const bungaTaburBackground = svg(
  72,
  72,
  `<g transform='translate(18 18)'>
     <path d='M0-7L1.8-1.8L7 0L1.8 1.8L0 7L-1.8 1.8L-7 0L-1.8-1.8Z' fill='#334854' fill-opacity='.08'/>
     <path d='M0-4L1-1L4 0L1 1L0 4L-1 1L-4 0L-1-1Z' fill='#334854' fill-opacity='.06' transform='rotate(45)'/>
     <circle r='1.3' fill='#C9971C' fill-opacity='.35'/>
   </g>
   <g transform='translate(54 54)'>
     <path d='M0-5L1.3-1.3L5 0L1.3 1.3L0 5L-1.3 1.3L-5 0L-1.3-1.3Z' fill='#E04462' fill-opacity='.09'/>
     <circle r='1' fill='#C9971C' fill-opacity='.3'/>
   </g>`
);

/** Pucuk rebung: a row of bamboo-shoot triangles. 24x16, points up. */
const pucukRebung = svg(
  24,
  16,
  `<path d='M0 16L12 0L24 16Z' fill='url(#g)'/>
   <path d='M5.5 16L12 7.2L18.5 16Z' fill='#334854'/>
   <path d='M12 10.6L13.8 13.3L12 16L10.2 13.3Z' fill='#E04462'/>`
);

/** Badan kain: gold flower lattice on a silk ground of `ground`. 32x32. */
export const songketCloth = (ground: string) =>
  svg(
    32,
    32,
    `<rect width='32' height='32' fill='${ground}'/>
     <path d='M0 16L16 0L32 16L16 32Z' fill='none' stroke='#E8B83A' stroke-opacity='.55' stroke-width='1' stroke-dasharray='2 1.5'/>
     <g fill='url(#g)'>
       <path d='M16 9L17.6 14.4L23 16L17.6 17.6L16 23L14.4 17.6L9 16L14.4 14.4Z'/>
       <path d='M0 -3L1.2 -1.2L3 0L1.2 1.2L0 3L-1.2 1.2L-3 0L-1.2 -1.2Z' transform='translate(0 0)'/>
       <path d='M0 -3L1.2 -1.2L3 0L1.2 1.2L0 3L-1.2 1.2L-3 0L-1.2 -1.2Z' transform='translate(32 0)'/>
       <path d='M0 -3L1.2 -1.2L3 0L1.2 1.2L0 3L-1.2 1.2L-3 0L-1.2 -1.2Z' transform='translate(0 32)'/>
       <path d='M0 -3L1.2 -1.2L3 0L1.2 1.2L0 3L-1.2 1.2L-3 0L-1.2 -1.2Z' transform='translate(32 32)'/>
     </g>
     <circle cx='16' cy='16' r='1.6' fill='${ground}'/>`
  );

/** Tepi kain: narrow gold border band for a cloth's long edges. 12x12. */
export const clothEdge = (ground: string) =>
  svg(
    12,
    12,
    `<rect width='12' height='12' fill='url(#g)'/>
     <path d='M6 1.5L10.5 6L6 10.5L1.5 6Z' fill='${ground}'/>
     <path d='M6 4L8 6L6 8L4 6Z' fill='url(#g)'/>`
  );

/** Kepala band: gold pucuk rebung on the cloth's own colour. 24x22. */
export const clothKepala = (ground: string) =>
  svg(
    24,
    22,
    `<rect width='24' height='22' fill='${ground}'/>
     <path d='M1 22L12 3L23 22Z' fill='url(#g)'/>
     <path d='M6 22L12 11.5L18 22Z' fill='${ground}'/>
     <path d='M12 15L13.8 18.5L12 22L10.2 18.5Z' fill='url(#g)'/>
     <circle cx='12' cy='1.6' r='1.2' fill='url(#g)'/>`
  );

/** Pucuk rebung turned sideways, pointing right. 16x24. */
const pucukRebungSide = svg(
  16,
  24,
  `<path d='M0 0L16 12L0 24Z' fill='url(#g)'/>
   <path d='M0 5.5L8.8 12L0 18.5Z' fill='#334854'/>
   <path d='M2.8 12L5.4 10.2L8 12L5.4 13.8Z' fill='#E04462'/>`
);

/** Vertical column of pucuk rebung. `flip` points them left. */
export function PucukRebungColumn({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={cn("w-4", flip && "-scale-x-100", className)}
      style={{ backgroundImage: pucukRebungSide, backgroundSize: "16px 24px", backgroundRepeat: "repeat-y", backgroundPosition: "center" }}
    />
  );
}

/** Rambu: the loose fringe at the end of a woven cloth. */
export function Rambu({ className, color = "#334854" }: { className?: string; color?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("h-6 w-full", className)}
      style={{
        backgroundImage: `radial-gradient(circle at 3px 3px, ${color} 2.2px, transparent 2.6px), repeating-linear-gradient(90deg, ${color} 0 1.5px, transparent 1.5px 6px)`,
        backgroundSize: "6px 6px, 6px 100%",
        backgroundRepeat: "repeat-x, repeat-x",
        maskImage: "linear-gradient(#000 55%, transparent)",
      }}
    />
  );
}

/** Full-width woven songket band. */
export function SongketDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("h-5 w-full", className)}
      style={{ backgroundImage: songketBackground, backgroundSize: "32px 20px", backgroundPosition: "center" }}
    />
  );
}

/** Row of pucuk rebung triangles. `down` points them downward (for top edges). */
export function PucukRebung({ className, down = false }: { className?: string; down?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={cn("h-4 w-full", down && "-scale-y-100", className)}
      style={{ backgroundImage: pucukRebung, backgroundSize: "24px 16px", backgroundRepeat: "repeat-x", backgroundPosition: "center" }}
    />
  );
}
