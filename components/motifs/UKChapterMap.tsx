import { chapterDetails } from "@/data/chapters";

// Hand-drawn, stylised outline of Great Britain. Not geographically accurate.
const GB =
  "M92 8L110 6L118 18L112 30L124 34L130 48L120 60L128 72L118 84L124 98L134 110L140 126L148 142L154 160L162 178L168 194L178 206L186 222L180 236L190 248L184 262L166 268L150 272L134 270L118 276L100 282L82 292L64 300L56 292L72 280L90 270L96 262L82 256L70 252L74 240L66 230L76 220L86 212L80 204L88 194L98 188L96 176L102 166L96 154L88 146L92 134L84 124L78 112L70 100L76 90L68 80L74 66L66 54L74 42L70 30L80 20Z";

export function UKChapterMap({
  active,
  onSelect,
  className = "mx-auto block h-60 w-auto max-w-full",
}: {
  active: string;
  onSelect?: (chapter: string) => void;
  className?: string;
}) {
  const entries = Object.entries(chapterDetails);
  const hub = chapterDetails["London & South East"].pin;

  return (
    <svg viewBox="40 0 170 310" className={className} role="img" aria-label={`Stylised map of Great Britain with 7 chapter pins. Selected: ${active}.`}>
      <path d={GB} fill="#F6EBD3" />
      {/* running stitch outline, as if embroidered */}
      <path d={GB} fill="none" stroke="#334854" strokeWidth="2" strokeDasharray="5 3" strokeLinecap="round" strokeLinejoin="round" />
      {/* network lines out from London */}
      {entries.map(([name, d]) =>
        name === "London & South East" ? null : (
          <path
            key={name}
            d={`M${hub.x} ${hub.y}L${d.pin.x} ${d.pin.y}`}
            stroke={name === active ? "#E04462" : "#334854"}
            strokeOpacity={name === active ? 0.9 : 0.25}
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
        )
      )}
      {entries.map(([name, d]) => {
        const on = name === active;
        return (
          <g
            key={name}
            transform={`translate(${d.pin.x} ${d.pin.y})`}
            onClick={onSelect ? () => onSelect(name) : undefined}
            className={onSelect ? "cursor-pointer" : undefined}
            aria-hidden="true"
          >
            <circle r={on ? 13 : 0} fill="#E04462" opacity="0.18" />
            <path
              d="M0 0C-6-8-8-11-8-15A8 8 0 0 1 8-15C8-11 6-8 0 0Z"
              fill={on ? "#E04462" : "#334854"}
              stroke="#fff"
              strokeWidth="1.2"
            />
            <circle cy="-15" r="3" fill={on ? "#F9C535" : "#fff"} />
          </g>
        );
      })}
    </svg>
  );
}
