"""Generates the Partsch logo from Montserrat Medium outlines, matching the logo artwork
supplied by the owner (spaced capitals PARTSCH and a square full stop):
  public/logo.svg        ink-blue letters, crimson square (brand crimson #B3202E)
  public/logo-white.svg  white letters, crimson square (brand crimson #B3202E) (dark backgrounds)
  public/favicon.svg     white "P" with the crimson square (brand crimson #B3202E) on an ink-blue square
Letter positions are measured from the supplied artwork (left edge of each letter in px at
a cap height of 43 px), so the spacing is the same as in the original.
Re-run only if the logo changes: python3 scripts/build-logo.py (needs: pip install fonttools brotli)."""
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen

INK, CRIMSON, WHITE = '#13294B', '#B3202E', '#FFFFFF'
f = TTFont('node_modules/@fontsource/montserrat/files/montserrat-latin-500-normal.woff2')
gs = f.getGlyphSet(); cmap = f.getBestCmap()
CAP = f['OS/2'].sCapHeight

# From the artwork: cap height 43 px; ink left edge of each letter, and the square.
ART_CAP = 43
LEFT = {'P': 18, 'A': 66, 'R': 130, 'T': 184, 'S': 237, 'C': 288, 'H': 350}
SQUARE_X, SQUARE_SIZE = 407, 13.5
k = CAP / ART_CAP  # artwork px -> font units


def glyph(ch):
    name = cmap[ord(ch)]
    pen = SVGPathPen(gs); gs[name].draw(pen)
    b = BoundsPen(gs); gs[name].draw(b)
    return pen.getCommands(), b.bounds


def letters(color):
    out, right = [], 0
    for ch, left in LEFT.items():
        d, (x0, y0, x1, y1) = glyph(ch)
        tx = (left - 18) * k - x0
        out.append(f'<path transform="translate({tx:.0f} 0)" fill="{color}" d="{d}"/>')
        right = max(right, tx + x1)
    sx = (SQUARE_X - 18) * k
    s = SQUARE_SIZE * k
    return ''.join(out), sx, s, max(right, sx + s)


def logo(color):
    paths, sx, s, w = letters(color)
    # C and S overshoot the baseline and cap height slightly
    top, bottom = CAP + 0.02 * CAP, -0.02 * CAP
    h = top - bottom
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" role="img" aria-label="Partsch">'
            f'<g transform="translate(0 {top:.0f}) scale(1 -1)">{paths}'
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
