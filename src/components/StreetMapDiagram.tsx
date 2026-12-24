/**
 * The handout's sample map (ECSE 211, Fall 2026) with the street the robot maps
 * in Phase 1 and replays in Phase 2. Coordinates are tiles: x from -1 to 8,
 * y from -1 to 4, origin at a gridline crossing.
 */
const BOXES: [number, number][] = [
  [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3],
  [1, 1], [2, 1], [3, 1], [4, 1], [4, 0],
  [6, 0], [6, 1], [6, 2],
];
const PATH: [number, number][] = [[1, 2.5], [5.5, 2.5], [5.5, 0]];
const HOME: [number, number][] = [[5.5, 0], [5.5, -0.5], [0.5, -0.5], [0, 0]];

const U = 40; // px per tile
const X0 = -1, Y1 = 4;
const px = (x: number) => (x - X0) * U;
const py = (y: number) => (Y1 - y) * U;
const pts = (p: [number, number][]) => p.map(([x, y]) => `${px(x)},${py(y)}`).join(" ");

export function StreetMapDiagram() {
  const w = 9 * U, h = 5 * U;
  return (
    <figure className="rounded-xl border border-line bg-surface p-4 sm:p-6">
      <svg
        viewBox={`-28 -12 ${w + 40} ${h + 52}`}
        className="h-auto w-full"
        role="img"
        aria-labelledby="street-map-title street-map-desc"
      >
        <title id="street-map-title">Sample street map</title>
        <desc id="street-map-desc">
          A 9 by 5 grid. The street enters at (1, 2.5), runs right to a corner at (5.5, 2.5), then down to its end at
          (5.5, 0). The robot returns to the origin along the bottom row.
        </desc>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--accent)" />
          </marker>
          <marker id="arrow-home" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--muted)" />
          </marker>
        </defs>

        <rect x={0} y={0} width={w} height={h} fill="var(--tile)" rx={3} />
        {BOXES.map(([x, y]) => (
          <rect key={`${x},${y}`} x={px(x)} y={py(y + 1)} width={U} height={U} fill="var(--box)" />
        ))}
        {Array.from({ length: 10 }, (_, i) => (
          <line key={`v${i}`} x1={i * U} y1={0} x2={i * U} y2={h} stroke="var(--ink)" strokeOpacity={0.25} />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <line key={`h${i}`} x1={0} y1={i * U} x2={w} y2={i * U} stroke="var(--ink)" strokeOpacity={0.25} />
        ))}

        {/* drop-off opening */}
        <line x1={px(1)} y1={py(-1)} x2={px(2)} y2={py(-1)} stroke="var(--warm)" strokeWidth={5} strokeLinecap="round" />
        <text x={px(1.5)} y={py(-1) + 20} textAnchor="middle" fontSize={11} fill="var(--warm)" fontWeight={600}>
          drop-off
        </text>

        <polyline points={pts(HOME)} fill="none" stroke="var(--muted)" strokeWidth={2} strokeDasharray="5 4" markerEnd="url(#arrow-home)" />
        <polyline points={pts(PATH)} fill="none" stroke="var(--accent)" strokeWidth={4} strokeLinejoin="round" markerEnd="url(#arrow)" />

        {PATH.map(([x, y], i) => (
          <circle key={i} cx={px(x)} cy={py(y)} r={5} fill="var(--surface)" stroke="var(--accent)" strokeWidth={2.5} />
        ))}
        <text x={px(1) + 4} y={py(2.5) - 9} fontSize={11} fill="var(--ink)" fontWeight={600}>entrance</text>
        <text x={px(5.5) - 6} y={py(2.5) - 9} fontSize={11} fill="var(--ink)" fontWeight={600} textAnchor="end">corner</text>
        <text x={px(5.5) - 10} y={py(0) + 16} fontSize={11} fill="var(--ink)" fontWeight={600} textAnchor="end">end</text>

        <circle cx={px(0)} cy={py(0)} r={5} fill="var(--ink)" />
        <text x={px(0) - 8} y={py(0) + 4} fontSize={11} fill="var(--ink)" textAnchor="end">(0, 0)</text>

        {[-1, 0, 1, 2, 3, 4, 5, 6, 7, 8].map((x) => (
          <text key={x} x={px(x)} y={h + 34} fontSize={10} fill="var(--muted)" textAnchor="middle">{x}</text>
        ))}
        {[-1, 0, 1, 2, 3, 4].map((y) => (
          <text key={y} x={-12} y={py(y) + 3} fontSize={10} fill="var(--muted)" textAnchor="middle">{y}</text>
        ))}
      </svg>
      <figcaption className="mt-3 text-sm text-muted">
        The handout&apos;s sample map. Phase 1 saves the street as just three points: entrance (1, 2.5), corner
        (5.5, 2.5) and end (5.5, 0). Phase 2 replays them. The dashed line is the route home, planned around every
        mapped box.
      </figcaption>
    </figure>
  );
}
