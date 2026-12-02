import { SPRITE_PALETTE, type SpriteDef } from "@/data/sprites";

/**
 * One of the site's pixel sprites, standing still: its first frame, drawn as crisp SVG, `unit`
 * CSS pixels to each of its pixels. Runs of one colour become a single rect.
 */
export default function Sprite({ def, unit = 3, flip }: { def: SpriteDef; unit?: number; flip?: boolean }) {
  const frame = def.frames[0] ?? [];
  const cols = Math.max(1, ...frame.map((row) => row.length));
  const rows = Math.max(1, frame.length);
  const runs: { x: number; y: number; w: number; fill: string }[] = [];
  frame.forEach((row, y) => {
    for (let x = 0; x < row.length; ) {
      const fill = SPRITE_PALETTE[row[x]];
      let w = 1;
      while (x + w < row.length && row[x + w] === row[x]) w++;
      if (fill) runs.push({ x, y, w, fill });
      x += w;
    }
  });
  return (
    <svg
      viewBox={`0 0 ${cols} ${rows}`}
      width={cols * unit}
      height={rows * unit}
      shapeRendering="crispEdges"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      {runs.map((r) => (
        <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.w} height={1} fill={r.fill} />
      ))}
    </svg>
  );
}
