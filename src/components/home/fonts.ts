import localFont from "next/font/local";

/**
 * The reading face: a 16-pixel bitmap font. It is DotGothic16 (SIL Open Font License, see
 * fonts/DotGothic16-OFL.txt) redrawn onto an exact 16-dot grid, with proportional Latin; how and
 * why is in scripts/build-dot-font.py. It is only ever set at 16px and 32px, where every dot of
 * it is a whole number of pixels (see home.module.css).
 *
 * The file holds Latin-1, a few marks and arrows, and 中文: 6 kB. Any other Chinese character
 * falls through to the reader's own font.
 */
export const dot = localFont({
  src: "./fonts/dot16.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-dot",
  display: "swap",
  adjustFontFallback: false,
});
