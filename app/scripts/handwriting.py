"""Draws Ming's Chinese handwritten lines as vector shapes, into src/data/handwriting.ts.

The typeface is 新叶念体, from the npm package @fontpkg/xin-ye-nian-ti. It is free for commercial use, but its
terms don't allow the font file on a website, so only the drawn shapes are kept here. Never commit the font.

To add or change a line, edit LINES (it must match the zh text in the page) and run:
  pip install fonttools
  python3 scripts/handwriting.py path/to/xinye.otf
"""
import pathlib
import re
import sys

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

LINES = [
    '嘿！我是舒茗。',
    '与世界和人产生链接。',
    '被打动了，就忍不住想分享给你。',
    '先解决问题，情绪晚点再说。',
]

font = TTFont(sys.argv[1])
glyphs = font.getGlyphSet()
names = font.getBestCmap()
scale = 1000 / font['head'].unitsPerEm


def draw(phrase):
    """Sets the letters by hand-like gaps rather than the font's own spacing."""
    pen = SVGPathPen(glyphs, ntos=lambda v: str(round(v)))
    x = low = high = 0
    for char in phrase:
        glyph = glyphs[names[ord(char)]]
        box = BoundsPen(glyphs)
        glyph.draw(box)
        if box.bounds is None:
            x += 300
            continue
        left, bottom, right, top = (v * scale for v in box.bounds)
        gap = 40 if char in '，。！' else 120 if x else 10
        x += gap - left
        glyph.draw(TransformPen(pen, (scale, 0, 0, -scale, x, 0)))
        x += right
        low, high = max(low, -bottom), max(high, top)
    width = round(x + (260 if phrase[-1] == '，' else 40))
    return f"    {{ width: {width}, top: {-round(high + 20)}, height: {round(high + low + 40)}, path: '{pen.getCommands()}' }},\n"


file = pathlib.Path(__file__).parent.parent / 'src/data/handwriting.ts'
start = re.match(r'.*?= \{\n', file.read_text('utf-8'), re.S)[0]
for line in LINES:
    start += f"  '{line}': [\n" + ''.join(draw(p) for p in re.findall(r'[^，]+，?', line)) + '  ],\n'
file.write_text(start + '}\n', 'utf-8')
