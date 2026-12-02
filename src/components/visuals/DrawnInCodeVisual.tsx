/**
 * Animated pixel-art scene for Drawn in code, the three cities.
 *
 * Amsterdam's canal houses and London's clock tower and bus stand finished on the ground line;
 * Berlin is still being drawn. The pencil goes along it a few pixels at a time, the TV tower
 * and then the Gate appear under it in pencil lines, and after a while they are rubbed out
 * again, left to right, for the next pass. Loop is 12s. Pure SVG + CSS keyframes (see
 * visuals.css, "Drawn in code"); the base frame, Berlin drawn and the pencil resting on the
 * Gate, is what prefers-reduced-motion gets.
 */
import { drawnBerlin, drawnBg, type Runs as RunData } from "./drawnPixels";
import { Paper, Runs } from "./PixelRuns";

/** Berlin's pencil lines, in the order the pencil draws them: column ranges, left to right. */
const STROKES: [number, number][] = [
  [66, 67],
  [68, 69],
  [70, 71],
  [76, 79],
  [80, 83],
  [84, 87],
  [88, 90],
];

function strokes(runs: RunData): RunData[] {
  return STROKES.map(([from, to]) =>
    Object.fromEntries(
      Object.entries(runs).map(([fill, rows]) => [
        fill,
        rows.flatMap(([x, y, w]) => {
          const a = Math.max(x, from);
          const b = Math.min(x + w - 1, to);
          return a <= b ? [[a, y, b - a + 1] as [number, number, number]] : [];
        }),
      ]),
    ),
  );
}

// The pencil, from its tip (86, 17) up and to the right: graphite, wood, yellow paint, ferrule, eraser.
const PENCIL = ["#3a3a3a", "#e8c9a0", "#f2c230", "#f2c230", "#f2c230", "#f2c230", "#b8bcc0", "#e88aa8"];
const SHADE: Record<string, string> = { "#f2c230": "#d9a920" };

export default function DrawnInCodeVisual() {
  return (
    <div className="relative w-full shrink-0">
      <div className="border-4 border-[#2d2d2d] bg-[#f7f1e3]">
        <svg viewBox="0 0 96 40" className="block h-auto w-full" shapeRendering="crispEdges" aria-hidden="true">
          <Paper id="dic-grid" />
          <Runs runs={drawnBg} />
          {strokes(drawnBerlin).map((stroke, i) => (
            <g key={STROKES[i][0]} className={`dic-stroke dic-stroke-${i + 1}`}>
              <Runs runs={stroke} />
            </g>
          ))}
          <g className="dic-pencil">
            {PENCIL.map((fill, i) => (
              <g key={i} fill={fill}>
                <rect x={86 + i} y={17 - i} width={1} height={1} />
                {i > 0 && <rect x={87 + i} y={17 - i} width={1} height={1} fill={SHADE[fill] ?? fill} />}
              </g>
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
