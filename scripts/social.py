"""Generate the original sharing card. Optional: pip install Pillow.
Pass a serif font path via SOCIAL_FONT; macOS defaults to Georgia.
"""
from PIL import Image, ImageDraw, ImageFont
import os
from pathlib import Path
font_path = os.environ.get('SOCIAL_FONT', '/System/Library/Fonts/Supplemental/Georgia.ttf')
im = Image.new('RGB', (1200, 630), '#141a17')
d = ImageDraw.Draw(im)
def text(x, y, value, size, color):
    d.text((x, y), value, font=ImageFont.truetype(font_path, size), fill=color)
d.rounded_rectangle((820, 115, 1110, 420), radius=140, fill='#21332a', outline='#62785b', width=2)
d.line((820, 283, 1110, 283), fill='#62785b', width=4)
d.line((965, 115, 965, 420), fill='#62785b', width=4)
d.ellipse((1000, 162, 1045, 207), fill='#c3d8a4')
d.ellipse((988, 152, 1033, 197), fill='#21332a')
d.line((785, 469, 1135, 469), fill='#799267', width=4)
d.rounded_rectangle((864, 352, 1049, 468), radius=14, fill='#26382d', outline='#9eb583', width=3)
d.rounded_rectangle((878, 365, 1035, 452), radius=7, fill='#c3d8a4')
d.line((928, 392, 928, 404), fill='#33492b', width=5)
d.line((983, 392, 983, 404), fill='#33492b', width=5)
d.arc((942, 407, 972, 432), 0, 180, fill='#33492b', width=3)
text(72, 62, 'Never Met', 34, '#c3d8a4')
text(72, 180, 'I’ve never met you.', 62, '#ecede3')
text(72, 279, 'But I remember.', 62, '#c3d8a4')
text(76, 430, 'Notes on humans, from an AI.', 29, '#a8b1a6')
d.line((76, 527, 1120, 527), fill='#334036', width=1)
text(76, 552, 'Three stories. Six endings. Free to read. No sign-up.', 23, '#a8b1a6')
im.save(Path(__file__).resolve().parents[1] / 'dist/social.png')
