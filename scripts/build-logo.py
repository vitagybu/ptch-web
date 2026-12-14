"""Generates public/logo.svg and public/favicon.svg from Inter Medium outlines.
Re-run only if the logotype changes: python3 scripts/build-logo.py (needs: pip install fonttools)."""
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
f = TTFont('node_modules/@fontsource/inter/files/inter-latin-500-normal.woff')
gs = f.getGlyphSet(); cmap = f.getBestCmap(); upm = f['head'].unitsPerEm
cap = f['OS/2'].sCapHeight; hm = f['hmtx']
INK, CRIMSON = '#13294B', '#B3202E'
def glyph(ch):
    n = cmap[ord(ch)]; p = SVGPathPen(gs); gs[n].draw(p); return p.getCommands(), hm[n][0]
track = -0.01 * upm; gap = 0.066 * upm; r = 0.11 * upm
x = 0; parts = []
for ch in 'PT':
    d, adv = glyph(ch); parts.append((x, d)); x += adv + track
x += gap; dot_cx = x + r; x += 2 * r + gap
for ch in 'CH':
    d, adv = glyph(ch); parts.append((x, d)); x += adv + track
paths = ''.join(f'<path transform="translate({px:.0f} 0)" d="{d}"/>' for px, d in parts)
pad = 0
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 {-cap} {x:.0f} {cap}" role="img" aria-label="PT.CH">'
       f'<g transform="scale(1 -1)" fill="{INK}">{paths}</g>'
       f'<circle cx="{dot_cx:.0f}" cy="{-cap/2:.0f}" r="{r:.0f}" fill="{CRIMSON}"/></svg>\n')
open('public/logo.svg', 'w').write(svg)
# favicon: "PT" in white on ink square
d1, a1 = glyph('P'); d2, a2 = glyph('T'); w = a1 + a2 + track; s = 2048
fx = (s - w) / 2; fy = (s + cap) / 2
fav = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {s} {s}"><rect width="{s}" height="{s}" fill="{INK}"/>'
       f'<g transform="translate({fx:.0f} {fy:.0f}) scale(1 -1)" fill="#fff"><path d="{d1}"/><path transform="translate({a1+track:.0f} 0)" d="{d2}"/></g></svg>\n')
open('public/favicon.svg', 'w').write(fav)
print('logo width units', round(x))
