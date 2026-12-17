"""Generates the Partsch logotype from Inter Semibold outlines (the typeface of the whole site, as in the original PT·CH logotype):
  public/logo.svg       "Partsch." in ink blue, the full stop in crimson
  public/logo-white.svg the same in white (full stop stays crimson), for dark backgrounds
  public/favicon.svg    "P." (Inter Semibold) in white on an ink-blue square
Re-run only if the logotype changes: python3 scripts/build-logo.py (needs: pip install fonttools brotli).
The text is converted to outlines, so the logo looks the same without the font installed."""
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen

f = TTFont('node_modules/@fontsource/inter/files/inter-latin-600-normal.woff2')
gs = f.getGlyphSet(); cmap = f.getBestCmap(); hm = f['hmtx']
INK, CRIMSON, WHITE = '#13294B', '#B3202E', '#FFFFFF'
UPM = f['head'].unitsPerEm
TRACK = -0.02 * UPM  # slight tightening, as in the headings on the site


def glyph(ch):
    name = cmap[ord(ch)]
    pen = SVGPathPen(gs); gs[name].draw(pen)
    bounds = BoundsPen(gs); gs[name].draw(bounds)
    return pen.getCommands(), hm[name][0], bounds.bounds


def setline(text):
    """Returns positioned paths, total advance and the ink bounds of a word."""
    x, parts = 0.0, []
    x0 = y0 = float('inf'); x1 = y1 = float('-inf')
    for i, ch in enumerate(text):
        d, adv, b = glyph(ch)
        parts.append((x, d, ch))
        if b:
            x0, y0 = min(x0, x + b[0]), min(y0, b[1])
            x1, y1 = max(x1, x + b[2]), max(y1, b[3])
        x += adv + (TRACK if i < len(text) - 1 else 0)
    return parts, (x0, y0, x1, y1)


def wordmark(color):
    parts, (x0, y0, x1, y1) = setline('Partsch.')
    pad = 0.02 * UPM
    w, h = x1 - x0 + 2 * pad, y1 - y0 + 2 * pad
    paths = ''.join(
        f'<path transform="translate({px - x0 + pad:.0f} 0)" fill="{CRIMSON if ch == "." else color}" d="{d}"/>'
        for px, d, ch in parts
    )
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" role="img" aria-label="Partsch">'
            f'<g transform="translate(0 {y1 + pad:.0f}) scale(1 -1)">{paths}</g></svg>\n')


open('public/logo.svg', 'w').write(wordmark(INK))
open('public/logo-white.svg', 'w').write(wordmark(WHITE))

# Favicon: "P." centred on the ink square, in the Semibold cut so it stays legible at 16 px.
f = TTFont('node_modules/@fontsource/inter/files/inter-latin-600-normal.woff2')
gs = f.getGlyphSet(); cmap = f.getBestCmap(); hm = f['hmtx']
parts, (x0, y0, x1, y1) = setline('P.')
S = 2048
scale = (S * 0.62) / (y1 - y0)
gw, gh = (x1 - x0) * scale, (y1 - y0) * scale
tx, ty = (S - gw) / 2 - x0 * scale, (S + gh) / 2 + y0 * scale
paths = ''.join(
    f'<path transform="translate({px:.0f} 0)" fill="{CRIMSON if ch == "." else WHITE}" d="{d}"/>'
    for px, d, ch in parts
)
fav = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {S} {S}"><rect width="{S}" height="{S}" fill="{INK}"/>'
       f'<g transform="translate({tx:.0f} {ty:.0f}) scale({scale:.4f} {-scale:.4f})">{paths}</g></svg>\n')
open('public/favicon.svg', 'w').write(fav)
print('ok')
