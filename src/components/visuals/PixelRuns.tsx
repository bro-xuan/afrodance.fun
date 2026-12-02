import type { Runs as RunData } from "./drawnPixels";

/** A layer of pixel runs, one <g> per colour. */
export function Runs({ runs }: { runs: RunData }) {
  return Object.entries(runs).map(([fill, rows]) => (
    <g key={fill} fill={fill}>
      {rows.map(([x, y, w]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height={1} />
      ))}
    </g>
  ));
}

/**
 * A small bitmap drawn at (x, y): one string per row, one character per pixel, "." for none.
 * `palette` maps the characters to colours.
 */
export function Bitmap({ rows, x, y, palette }: { rows: string[]; x: number; y: number; palette: Record<string, string> }) {
  const rects: { x: number; y: number; w: number; fill: string }[] = [];
  rows.forEach((row, j) => {
    for (let i = 0; i < row.length; ) {
      let w = 1;
      while (i + w < row.length && row[i + w] === row[i]) w++;
      if (palette[row[i]]) rects.push({ x: x + i, y: y + j, w, fill: palette[row[i]] });
      i += w;
    }
  });
  return rects.map((r) => <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.w} height={1} fill={r.fill} />);
}

/** The cream paper most scenes sit on, with its dot every eight pixels. */
export function Paper({ id }: { id: string }) {
  return (
    <>
      <defs>
        <pattern id={id} width="8" height="8" patternUnits="userSpaceOnUse">
          <rect x="3" y="3" width="1" height="1" fill="#e4dac2" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="96" height="40" fill="#f7f1e3" />
      <rect x="0" y="0" width="96" height="40" fill={`url(#${id})`} />
    </>
  );
}
