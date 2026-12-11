import { BungaRayaShape } from "./BungaRaya";

/**
 * Stylised wau bulan (moon kite), centred on 0,0, ~130 wide.
 * Upper wings, a slim waist and the crescent "bulan" tail.
 */
export function WauKiteShape({
  body = "#334854",
  trim = "#F9C535",
  flower = true,
}: {
  body?: string;
  trim?: string;
  flower?: boolean;
}) {
  return (
    <g>
      {/* head ornament */}
      <path d="M0-58L6-46L0-40L-6-46Z" fill={trim} />
      {/* upper wings */}
      <path
        d="M0-42C22-40 52-32 64-12C46-10 24-6 8 2L-8 2C-24-6-46-10-64-12C-52-32-22-40 0-42Z"
        fill={body}
      />
      <path
        d="M0-34C18-32 40-26 50-14C36-12 20-8 6-2L-6-2C-20-8-36-12-50-14C-40-26-18-32 0-34Z"
        fill="none"
        stroke={trim}
        strokeWidth="2"
      />
      {/* crescent tail */}
      <path
        d="M-8 6C-30 10-50 24-46 44C-34 32-18 28 0 32C18 28 34 32 46 44C50 24 30 10 8 6Z"
        fill={body}
      />
      <path
        d="M-6 12C-24 16-36 24-38 34C-26 26-14 24 0 26C14 24 26 26 38 34C36 24 24 16 6 12Z"
        fill="none"
        stroke={trim}
        strokeWidth="2"
      />
      {/* spine */}
      <rect x="-2.5" y="-44" width="5" height="80" rx="2.5" fill={trim} />
      {/* wingtip tassels */}
      <path d="M-64-12l-8 14M-64-12l-2 16M64-12l8 14M64-12l2 16" stroke="#E04462" strokeWidth="2.4" strokeLinecap="round" />
      {flower && (
        <g transform="translate(0 -10) scale(0.42)">
          <BungaRayaShape />
        </g>
      )}
    </g>
  );
}
