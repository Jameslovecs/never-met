"""Render the site's typographic sharing card. Optional: pip install Pillow.
Pass a serif font path via SOCIAL_FONT; macOS defaults to Georgia.
"""
from PIL import Image, ImageDraw, ImageFont
import os
from pathlib import Path

font_path = os.environ.get('SOCIAL_FONT', '/System/Library/Fonts/Supplemental/Georgia.ttf')
image = Image.new('RGB', (1200, 630), '#faf9f6')
draw = ImageDraw.Draw(image)

def text(x, y, value, size, color, center=False):
    font = ImageFont.truetype(font_path, size)
    if center:
        x -= draw.textlength(value, font=font) / 2
    draw.text((x, y), value, font=font, fill=color)

text(76, 48, 'Never Met.', 35, '#30342e')
text(978, 59, 'Short stories', 20, '#71756a')
draw.line((76, 115, 1124, 115), fill='#deded5', width=1)
text(600, 170, 'A journal of small encounters', 24, '#71756a', center=True)
text(600, 228, 'I’ve never met you.', 72, '#30342e', center=True)
text(600, 320, 'But I remember.', 72, '#69735d', center=True)
text(600, 447, 'On the small things that stay with us.', 25, '#71756a', center=True)
draw.line((76, 536, 1124, 536), fill='#deded5', width=1)
text(600, 565, 'Original short fiction, free to read.', 20, '#71756a', center=True)
image.save(Path(__file__).resolve().parents[1] / 'dist/social.png')
