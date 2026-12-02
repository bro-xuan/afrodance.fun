#!/usr/bin/env python3
"""Builds src/components/home/fonts/dot16.woff2, the home page's reading face.

It is DotGothic16 (SIL Open Font License 1.1, https://github.com/fontworks-fonts/DotGothic16)
redrawn so that it is a true bitmap font at 16px:

  * DotGothic16's outlines are runs of slightly overlapping dots, about 74 units wide on a
    61.75-unit pitch, and many glyphs sit half a dot off the grid to centre them in their cell.
    At 16px no dot lands on a whole pixel, so every stroke is smeared over two. Here each glyph
    is read back into its dot matrix and redrawn as squares of exactly 1/16 em: at 16px one dot
    is one pixel, at 32px two.
  * It is fixed-pitch, eight dots to every Latin glyph, which sets "world" as "wor ld". Here the
    Latin is proportional: each glyph is as wide as its ink, plus one dot.
  * Two letters are redrawn. Its capital I is a bare stroke, the same as its l, which the fixed
    pitch told apart and proportional spacing does not ("AI" read as "Al"): it gets serifs. Its T
    is a dot shorter than every other capital: it gets the dot back.
  * Only what the site sets in it is kept (Latin-1, a few marks, four arrows, 中文): 6 kB.

Needs fontTools, brotli and Pillow. To rebuild (say, to add a character to UNICODES):

  curl -LO https://raw.githubusercontent.com/google/fonts/main/ofl/dotgothic16/DotGothic16-Regular.ttf
  python3 scripts/build-dot-font.py DotGothic16-Regular.ttf src/components/home/fonts/dot16.woff2
"""
import math
import sys

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont, newTable
from PIL import Image, ImageDraw

# ── Reading DotGothic16 ──────────────────────────────────────────────────────────────────────
PITCH, DOT = 61.75, 74            # its dots, in its own units (1000 to the em)
PAD = 40

UNICODES = (
    list(range(0x20, 0x7F))                                # Basic Latin
    + list(range(0xA0, 0x100))                             # Latin-1
    + [0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D]     # – — ‘ ’ “ ”
    + [0x2190, 0x2191, 0x2192, 0x2193]                     # ← ↑ → ↓
    + [0x4E2D, 0x6587]                                     # 中文
)
SKIP = {0xAD}                                              # the soft hyphen draws nothing

# Letters drawn here instead of read from DotGothic16: rows top first, standing on the baseline.
REDRAWN = {
    ord("I"): ["###"] + [".#."] * 11 + ["###"],
    ord("T"): ["#######"] + ["...#..."] * 12,
}


def contours_of(glyphs, name):
    pen = DecomposingRecordingPen(glyphs)
    glyphs[name].draw(pen)
    out, cur = [], []
    for op, args in pen.value:
        if op == "moveTo":
            cur = [args[0]]
        elif op == "lineTo":
            cur.append(args[0])
        elif op in ("qCurveTo", "curveTo"):
            raise SystemExit(f"{name} has curves: this reads straight-edged dot outlines only")
        elif op in ("closePath", "endPath"):
            if len(cur) > 2:
                out.append(cur)
            cur = []
    return out


def signed_area(points):
    return sum(x0 * y1 - x1 * y0 for (x0, y0), (x1, y1) in zip(points, points[1:] + points[:1])) / 2


def read_glyph(glyphs, name):
    """The glyph's dots: (rows top first, bottom row's height above the baseline, left edge), both
    in dots and both possibly ending in .5, or None when the glyph is empty."""
    contours = contours_of(glyphs, name)
    if not contours:
        return None
    xs = [p[0] for c in contours for p in c]
    ys = [p[1] for c in contours for p in c]
    x0, y0, x1, y1 = min(xs), min(ys), max(xs), max(ys)

    # The outline, filled at one pixel to the unit (y is up in the font and down in the image).
    im = Image.new("L", (int(x1 - x0) + 2 * PAD, int(y1 - y0) + 2 * PAD), 0)
    draw = ImageDraw.Draw(im)
    ordered = sorted(contours, key=lambda c: -abs(signed_area(c)))
    outer = math.copysign(1, signed_area(ordered[0]))
    for c in ordered:
        fill = 255 if math.copysign(1, signed_area(c)) == outer else 0
        draw.polygon([(x - x0 + PAD, y1 - y + PAD) for x, y in c], fill=fill)
    px = im.load()

    # The glyph's own grid, from its own edges: n dots across w units have a pitch of (w - dot) / (n - 1).
    def axis(lo, hi):
        n = max(1, round((hi - lo - DOT) / PITCH) + 1)
        return n, ((hi - lo - DOT) / (n - 1) if n > 1 else PITCH)

    nx, pitch_x = axis(x0, x1)
    ny, pitch_y = axis(y0, y1)
    rows = []
    for j in range(ny - 1, -1, -1):
        row = ""
        for i in range(nx):
            cx = PAD + DOT / 2 + pitch_x * i
            cy = im.height - PAD - DOT / 2 - pitch_y * j
            window = [px[x, y] > 127 for y in range(int(cy) - 12, int(cy) + 13) for x in range(int(cx) - 12, int(cx) + 13)]
            cover = sum(window) / len(window)
            if 0.1 < cover < 0.9:
                raise SystemExit(f"{name}: dot ({i}, {j}) is half covered, so its grid was misread")
            row += "#" if cover > 0.5 else "."
        rows.append(row)
    return rows, (y0 + 28) / PITCH, (x0 - 28) / PITCH


# ── Redrawing it ─────────────────────────────────────────────────────────────────────────────
UPEM, U = 1024, 64                # 16 dots to the em, 64 units to the dot
ASCENT, DESCENT = 14, 2           # dots above and below the baseline: together one em
SPACE = 5                         # the word space, in dots


def outline(cells):
    """The outline of a set of (column, row) dots, as closed loops of corner points: the dots'
    outer edges chained together, so that runs of dots become one shape with no seams inside."""
    edges = {}
    for (i, j) in cells:
        for (a, b), neighbour in (
            (((i, j), (i, j + 1)), (i - 1, j)),              # left side, going up
            (((i, j + 1), (i + 1, j + 1)), (i, j + 1)),      # top, going right
            (((i + 1, j + 1), (i + 1, j)), (i + 1, j)),      # right side, going down
            (((i + 1, j), (i, j)), (i, j - 1)),              # bottom, going left
        ):
            if neighbour not in cells:
                edges.setdefault(a, []).append(b)
    loops = []
    while edges:
        start = next(iter(edges))
        loop, at, heading = [start], start, None
        while True:
            options = edges[at]
            nxt = options[0]
            if len(options) > 1 and heading:
                # Where two dots meet at a corner, turn right: each keeps its own outline.
                right = (heading[1], -heading[0])
                nxt = next((o for o in options if (o[0] - at[0], o[1] - at[1]) == right), nxt)
            options.remove(nxt)
            if not options:
                del edges[at]
            heading, at = (nxt[0] - at[0], nxt[1] - at[1]), nxt
            if at == start:
                break
            loop.append(at)
        # Drop the points along straight runs.
        corners = [
            p for k, p in enumerate(loop)
            if (p[0] - loop[k - 1][0], p[1] - loop[k - 1][1]) != (loop[(k + 1) % len(loop)][0] - p[0], loop[(k + 1) % len(loop)][1] - p[1])
        ]
        loops.append(corners)
    return loops


def glyph_from(cells):
    pen = TTGlyphPen(None)
    for loop in outline(cells):
        pen.moveTo((loop[0][0] * U, loop[0][1] * U))
        for x, y in loop[1:]:
            pen.lineTo((x * U, y * U))
        pen.closePath()
    return pen.glyph()


def half_up(v):
    return math.floor(v + 0.5)


def build(source, target):
    src = TTFont(source)
    cmap_in, glyph_set, hmtx = src.getBestCmap(), src.getGlyphSet(), src["hmtx"]

    order, cmap, glyphs, metrics = [".notdef"], {}, {}, {}
    box = {(i, j) for i in range(6) for j in range(12)} - {(i, j) for i in range(1, 5) for j in range(1, 11)}
    glyphs[".notdef"], metrics[".notdef"] = glyph_from(box), (7 * U, 0)

    for cp in UNICODES:
        if cp in SKIP or cp not in cmap_in:
            continue
        name = "space" if cp == 0x20 else f"uni{cp:04X}"
        read = read_glyph(glyph_set, cmap_in[cp])
        if read is None:                                   # the spaces
            cells, advance, left = set(), SPACE, 0
        else:
            rows, bottom, edge = read
            if cp in REDRAWN:
                rows, bottom = REDRAWN[cp], 0
            base = half_up(bottom)
            wide = hmtx[cmap_in[cp]][0] > 750              # a full-width glyph: 中文 and the arrows
            ideograph = 0x3000 <= cp <= 0x9FFF
            # Latin starts at its own left edge and ends one dot after its ink. An ideograph keeps
            # its place in its 16-dot cell; an arrow gets a dot of room on each side.
            left = half_up(edge) if ideograph else (1 if wide else 0)
            advance = 16 if ideograph else len(rows[0]) + (2 if wide else 1)
            cells = {
                (left + i, base + (len(rows) - 1 - r))
                for r, row in enumerate(rows) for i, bit in enumerate(row) if bit == "#"
            }
        order.append(name)
        cmap[cp] = name
        glyphs[name] = glyph_from(cells)
        metrics[name] = (advance * U, left * U if cells else 0)

    fb = FontBuilder(UPEM, isTTF=True)
    fb.setupGlyphOrder(order)
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics(metrics)
    fb.setupHorizontalHeader(ascent=ASCENT * U, descent=-DESCENT * U, lineGap=0)
    fb.setupNameTable({
        "copyright": "Copyright 2020 The DotGothic16 Project Authors (https://github.com/fontworks-fonts/DotGothic16). "
                     "Redrawn on a 16-dot grid with proportional Latin for afrodance.fun, 2026.",
        "familyName": "Afrodance Dot 16",
        "styleName": "Regular",
        "uniqueFontIdentifier": "Afrodance Dot 16 Regular 1.0",
        "fullName": "Afrodance Dot 16 Regular",
        "version": "Version 1.000",
        "psName": "AfrodanceDot16-Regular",
        "description": "DotGothic16, read back into its dot matrices and redrawn as exact squares of 1/16 em, "
                       "so that it is a true bitmap font at 16px and its multiples. See scripts/build-dot-font.py.",
        "licenseDescription": "This Font Software is licensed under the SIL Open Font License, Version 1.1. "
                              "This license is available with a FAQ at: https://scripts.sil.org/OFL",
        "licenseInfoURL": "https://scripts.sil.org/OFL",
    })
    fb.setupOS2(
        version=4,
        sTypoAscender=ASCENT * U, sTypoDescender=-DESCENT * U, sTypoLineGap=0,
        usWinAscent=ASCENT * U, usWinDescent=DESCENT * U,
        sxHeight=9 * U, sCapHeight=12 * U,
        fsSelection=0x40 | 0x80,                           # regular, and use the typo metrics
        achVendID="AFRO",
    )
    fb.setupPost(underlinePosition=-U, underlineThickness=U, isFixedPitch=0)
    # No hints, and none wanted: ask for plain smoothing at every size, never grid-fitting.
    gasp = newTable("gasp")
    gasp.version, gasp.gaspRange = 1, {0xFFFF: 0x000A}
    fb.font["gasp"] = gasp

    fb.font.flavor = "woff2" if target.endswith(".woff2") else None
    fb.save(target)
    print(f"{target}: {len(order)} glyphs")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    build(sys.argv[1], sys.argv[2])
