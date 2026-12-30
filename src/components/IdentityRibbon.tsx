const RIBBON_ITEMS = [
  "Evan Varian Jonandha",
  "Software Engineer",
  "FullStack Developer",
];

export default function IdentityRibbon() {
  // Repeat enough times so the seamless -50% marquee loop always fills wide ultrawide monitors
  const half = [
    ...RIBBON_ITEMS,
    ...RIBBON_ITEMS,
    ...RIBBON_ITEMS,
    ...RIBBON_ITEMS,
  ];
  const repeated = [...half, ...half];

  return (
    <div
      aria-label="Core identity"
      className="relative overflow-hidden border-y-2 border-valley-border bg-valley-alt py-3.5"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {repeated.map((item, index) => (
          <div key={`${item}-${index}`} className="flex items-center gap-8">
            <span className="font-mono text-xs font-semibold tracking-wide text-valley-ink sm:text-sm">
              {item}
            </span>
            <svg
              viewBox="0 0 8 8"
              className="h-2.5 w-2.5 shrink-0 pixel-art"
              shapeRendering="crispEdges"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="0"
                width="2"
                height="8"
                fill="var(--accent-primary)"
              />
              <rect
                x="0"
                y="3"
                width="8"
                height="2"
                fill="var(--accent-primary)"
              />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}
