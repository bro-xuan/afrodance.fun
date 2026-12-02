/**
 * Animated pixel-art scene for Paper Kite, the social media agency.
 *
 * A folded-paper kite on a long line in a pale sky: it rides up and down a pixel on the wind and
 * its tail, with its two red bows, flicks from side to side. Loop is 2.4s. Pure SVG + CSS
 * keyframes (see visuals.css, "Paper Kite"); the base frame is what prefers-reduced-motion gets.
 */
import { kiteBg, kiteBody, kiteTailA, kiteTailB } from "./drawnPixels";
import { Runs } from "./PixelRuns";

export default function PaperKiteVisual() {
  return (
    <div className="relative w-full shrink-0">
      <div className="border-4 border-[#2d2d2d] bg-[#d6e9f5]">
        <svg viewBox="0 0 96 40" className="block h-auto w-full" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="0" y="0" width="96" height="40" fill="#d6e9f5" />
          <Runs runs={kiteBg} />
          <g className="pkv-bob">
            <g className="pkv-tail-a">
              <Runs runs={kiteTailA} />
            </g>
            <g className="pkv-tail-b">
              <Runs runs={kiteTailB} />
            </g>
            <Runs runs={kiteBody} />
          </g>
        </svg>
      </div>
    </div>
  );
}
