/**
 * Animated pixel-art scene for Mora, the iOS app for couples.
 *
 * Two phones, one for each of you, in Mora's own colours, each with the garden the two of you
 * grow. Mora's pet lives on both: it walks off one screen and onto the other, and back, while a
 * heart beats between them. Loop is 10s. Pure SVG + CSS keyframes (see visuals.css, "Mora");
 * the base frame, the pet standing between the phones, is what prefers-reduced-motion gets.
 */
import { SPRITE_PALETTE, moraPet } from "@/data/sprites";
import { moraBg } from "./drawnPixels";
import { Bitmap, Paper, Runs } from "./PixelRuns";

const HEART = [".P.P.", "PPPPP", "PPPPP", ".PPP.", "..P.."];
const HEART_BIG = [".PP.PP.", "PPPPPPP", "PPPPPPP", ".PPPPP.", "..PPP..", "...P..."];
const PET_X = 42;
const PET_Y = 24;

export default function MoraVisual() {
  const [standing, stepping] = moraPet.frames;
  return (
    <div className="relative w-full shrink-0">
      <div className="border-4 border-[#2d2d2d] bg-[#f7f1e3]">
        <svg viewBox="0 0 96 40" className="block h-auto w-full" shapeRendering="crispEdges" aria-hidden="true">
          <Paper id="mrv-grid" />
          <Runs runs={moraBg} />

          <g className="mrv-heart">
            <Bitmap rows={HEART} x={45} y={9} palette={SPRITE_PALETTE} />
          </g>
          <g className="mrv-heart-big">
            <Bitmap rows={HEART_BIG} x={44} y={8} palette={SPRITE_PALETTE} />
          </g>

          {/* the pet: its body, then its two pairs of feet, which take turns */}
          <g className="mrv-walk">
            <Bitmap rows={standing.slice(0, -1)} x={PET_X} y={PET_Y} palette={SPRITE_PALETTE} />
            <g className="mrv-feet-a">
              <Bitmap rows={standing.slice(-1)} x={PET_X} y={PET_Y + standing.length - 1} palette={SPRITE_PALETTE} />
            </g>
            <g className="mrv-feet-b">
              <Bitmap rows={stepping.slice(-1)} x={PET_X} y={PET_Y + stepping.length - 1} palette={SPRITE_PALETTE} />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
