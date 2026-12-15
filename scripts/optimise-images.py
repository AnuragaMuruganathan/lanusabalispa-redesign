"""Resize + compress the original La Nusa assets into public/images as WebP.
Usage: python scripts/optimise-images.py <raw-dir>
Each entry: slug, source file prefix, widths to emit (capped at the source width)."""
import sys, os
from PIL import Image, ImageOps
RAW = sys.argv[1]
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'images')
MAP = [
  ('port', '22_', [1800, 900]), ('signature', '04_', [1254, 800]), ('honeymoon', '07_', [1086, 760]),
  ('room', '08_', [1680, 900]), ('room-tall', '03_', [1125, 700]), ('room-hearts', '05_', [1200, 700]),
  ('foot', '16_', [1280, 700]), ('hair', '11_', [1000]), ('stone', '12_', [1000]), ('candle', '13_', [720]),
  ('fruit-bath', '14_', [720]), ('balinese', '15_', [1280, 700]), ('lulur', '19_', [1280, 700]),
  ('aroma', '20_', [1280, 700]), ('facial', '21_', [1280, 700]),
  ('transfer', '24_', [1400, 900], 66), ('lobby', '25_', [1160]), ('stairs', '26_', [1160]), ('oils', '27_', [1160]),
  ('reception', '28_', [1400, 700]), ('guests-1', '31_', [900]),
  # shop, guests-2, guests-3, shop-bamboo, bags, shop-hat: no longer used on the page
]
files = os.listdir(RAW)
CROP = {}  # e.g. {'slug': (left, top, right, bottom)} to trim a frame from an original
total = 0
for entry in MAP:
    slug, prefix, widths = entry[:3]
    q = entry[3] if len(entry) > 3 else 76
    src = next(f for f in files if f.startswith(prefix))
    im = ImageOps.exif_transpose(Image.open(os.path.join(RAW, src))).convert('RGB')
    if slug in CROP: im = im.crop(CROP[slug])
    for i, w in enumerate(widths):
        w = min(w, im.width)
        h = round(im.height * w / im.width)
        name = f'{slug}.webp' if i == 0 else f'{slug}-{w}.webp'
        p = os.path.join(OUT, name)
        im.resize((w, h), Image.LANCZOS).save(p, 'WEBP', quality=q, method=6)
        total += os.path.getsize(p)
        print(f'{name:24} {w}x{h} {os.path.getsize(p)//1024} KB')
# logo as lossless WebP (same original file)
src = next(f for f in files if f.startswith('18_'))
p = os.path.join(OUT, 'logo.webp'); Image.open(os.path.join(RAW, src)).convert('RGBA').save(p, 'WEBP', lossless=True, method=6); total += os.path.getsize(p)
print('logo.webp', os.path.getsize(p)//1024, 'KB')
# TripAdvisor badge PNG: no longer used (the badge is part of the logo file)
print('TOTAL', total // 1024, 'KB')
