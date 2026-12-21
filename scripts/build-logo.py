"""Generates the logo from Montserrat outlines (variable font at weight 465), matching the
logo artwork supplied by the owner (spaced capitals PARQLINE and a square full stop):
  public/logo.svg        ink-blue letters, crimson square (brand crimson #B3202E)
  public/logo-white.svg  white letters, crimson square (dark backgrounds)
  public/favicon.svg     white "P" with the crimson square on an ink-blue square
Letter positions are measured from the supplied artwork (2000 px wide: cap height 169 px,
baseline at y 424, left edge of each letter), so the spacing is the same as in the original.
The Q of the artwork is a ring (Montserrat O) with a straight diagonal tail, drawn here.
Re-run only if the logo changes: python3 scripts/build-logo.py (needs: pip install fonttools brotli)."""
import math
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen

NAME = 'Parqline'
INK, CRIMSON, WHITE = '#13294B', '#B3202E', '#FFFFFF'
SRC = 'node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2'
f = instantiateVariableFont(TTFont(SRC), {'wght': 465})
gs = f.getGlyphSet(); cmap = f.getBestCmap()
CAP = f['OS/2'].sCapHeight

# Artwork measurements (px).
ART_CAP, BASE = 169, 424
LEFT = [('P', 177), ('A', 356), ('R', 596), ('O', 790), ('L', 1052), ('I', 1231), ('N', 1338), ('E', 1570)]
SQUARE_X, SQUARE_SIZE = 1755, 53
# Q tail: centre line from (890.3, 366.7) to (960.9, 430.3), 20 px wide, square ends.
TAIL = ((890.3, 366.7), (960.9, 430.3), 20.5)
X0 = LEFT[0][1]
k = CAP / ART_CAP  # artwork px -> font units


def ux(x): return (x - X0) * k
def uy(y): return (BASE - y) * k


def glyph(ch):
    name = cmap[ord(ch)]
    pen = SVGPathPen(gs); gs[name].draw(pen)
    b = BoundsPen(gs); gs[name].draw(b)
    return pen.getCommands(), b.bounds


def tail():
    (x1, y1), (x2, y2), w = TAIL
    dx, dy = x2 - x1, y2 - y1
    n = math.hypot(dx, dy); px, py = -dy / n * w / 2, dx / n * w / 2
    pts = [(x1 + px, y1 + py), (x2 + px, y2 + py), (x2 - px, y2 - py), (x1 - px, y1 - py)]
    return 'M' + ' L'.join(f'{ux(x):.0f} {uy(y):.0f}' for x, y in pts) + ' Z'


def letters(color):
    out, right = [], 0
    for ch, left in LEFT:
        d, (x0, y0, x1, y1) = glyph(ch)
        tx = ux(left) - x0
        out.append(f'<path transform="translate({tx:.0f} 0)" fill="{color}" d="{d}"/>')
        right = max(right, tx + x1)
    out.append(f'<path fill="{color}" d="{tail()}"/>')
    sx, s = ux(SQUARE_X), SQUARE_SIZE * k
    return ''.join(out), sx, s, max(right, sx + s)


def logo(color):
    paths, sx, s, w = letters(color)
    top, bottom = CAP * 1.012, uy(TAIL[1][1] + TAIL[2] * 0.4)  # O overshoot; Q tail below baseline
    h = top - bottom
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 {-top:.0f} {w:.0f} {h:.0f}" role="img" aria-label="{NAME}">'
            f'<g transform="scale(1 -1)">{paths}'
            f'<rect x="{sx:.0f}" y="0" width="{s:.0f}" height="{s:.0f}" fill="{CRIMSON}"/></g></svg>\n')


open('public/logo.svg', 'w').write(logo(INK))
open('public/logo-white.svg', 'w').write(logo(WHITE))

# Favicon: "P" and the square, on ink blue.
d, (x0, y0, x1, y1) = glyph('P')
s = SQUARE_SIZE * k * 1.15
gap = 0.12 * CAP
w = (x1 - x0) + gap + s
S = 2048
scale = S * 0.58 / CAP
tx = (S - w * scale) / 2 - x0 * scale
ty = (S + CAP * scale) / 2
fav = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {S} {S}"><rect width="{S}" height="{S}" fill="{INK}"/>'
       f'<g transform="translate({tx:.0f} {ty:.0f}) scale({scale:.4f} {-scale:.4f})">'
       f'<path fill="{WHITE}" d="{d}"/><rect x="{x1 + gap:.0f}" y="0" width="{s:.0f}" height="{s:.0f}" fill="{CRIMSON}"/></g></svg>\n')
open('public/favicon.svg', 'w').write(fav)
print('ok')
