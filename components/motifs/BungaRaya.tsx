const PETAL = "M0-30C12-30 17-12 0 0C-17-12-12-30 0-30Z";

/** Five-petal hibiscus as an SVG group, centred on 0,0 with radius ~30. */
export function BungaRayaShape({
  petal = "#E04462",
  vein = "#C4314E",
  centre = "#F9C535",
}: {
  petal?: string;
  vein?: string;
  centre?: string;
}) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((r) => (
        <g key={r} transform={`rotate(${r})`}>
          <path d={PETAL} fill={petal} />
          <path d="M0-4L0-24" stroke={vein} strokeWidth="1.6" strokeLinecap="round" />
        </g>
      ))}
      <circle r="5" fill={vein} />
      <path d="M0 0L9-16" stroke={centre} strokeWidth="2" strokeLinecap="round" />
      <circle cx="9" cy="-16" r="2.6" fill={centre} />
    </g>
  );
}

export function BungaRaya({
  className,
  size = 32,
  rotate = 0,
}: {
  className?: string;
  size?: number;
  rotate?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="-32 -32 64 64"
      width={size}
      height={size}
      className={className}
    >
      <g transform={`rotate(${rotate})`}>
        <BungaRayaShape />
      </g>
    </svg>
  );
}
