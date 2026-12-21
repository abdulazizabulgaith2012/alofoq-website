"""Normalise client logos extracted from the company profile PDF (page 8) into
public/assets/images/clients/. Only brands whose logo identity is unambiguous
are mapped; names without a verified logo stay text tiles on the site.

Run: python scripts/prepare-client-logos.py
"""

import os

from PIL import Image

SRC = r"C:\Users\Abdulaziz\AppData\Local\Temp\opencode\alofoq_logos2"
OUT = r"C:\Users\Abdulaziz\Desktop\ALOFOQ Website\public\assets\images\clients"
os.makedirs(OUT, exist_ok=True)

# xref in the profile PDF -> site slug
MAPPING = {
    "x419": "hilton",            # Hilton hand-symbol wordmark
    "x457": "hilton-alt",        # Hilton horizontal symbol + wordmark
    "x422": "rotana",            # Rotana
    "x425": "conrad",            # Conrad
    "x431": "hilton-garden-inn", # Hilton Garden Inn
    "x434": "doubletree",        # DoubleTree by Hilton
    "x440": "sheraton",          # Sheraton (supplied white-on-black -> inverted)
    "x460": "andorra-village",   # Andorra Village
    "x469": "comfort-inn",       # Comfort Inn
}

MAX_DIM = 240

for key, slug in MAPPING.items():
    src = os.path.join(SRC, key + ".png")
    im = Image.open(src).convert("RGBA")
    if slug == "sheraton":
        # Source is a white logo on black; invert to a dark logo for light cards.
        r, g, b, a = im.split()
        inv = Image.merge("RGBA", (r.point(lambda v: 255 - v), g.point(lambda v: 255 - v), b.point(lambda v: 255 - v), a))
        im = inv
    scale = min(MAX_DIM / im.width, MAX_DIM / im.height, 1)
    if scale < 1:
        im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    out = os.path.join(OUT, slug + ".png")
    im.save(out, optimize=True)
    print(f"{key} -> {slug}.png ({im.width}x{im.height})")