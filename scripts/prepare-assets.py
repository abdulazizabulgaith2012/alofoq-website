"""Generate site branding assets from the official logo files and profile-PDF extracts.

Run: python scripts/prepare-assets.py
Sources:
  - C:\\Users\\Abdulaziz\\Downloads\\ALOFOQ logo\\Logo-1..4.png  (official logo, transparent PNG)
  - profile PDF embedded images (Mitel phones/controllers, TeleMatrix phone, certificate scan)
"""

import os
import shutil

from PIL import Image, ImageDraw, ImageFont

ROOT = r"C:\Users\Abdulaziz\Desktop\ALOFOQ Website"
BR = os.path.join(ROOT, "public", "assets", "branding")
IMG = os.path.join(ROOT, "public", "assets", "images")
PROD = os.path.join(IMG, "products")
BRANDS = os.path.join(IMG, "brands")
CERT = os.path.join(ROOT, "public", "assets", "certifications")
SRC_LOGO = r"C:\Users\Abdulaziz\Downloads\ALOFOQ logo"
EX = r"C:\Users\Abdulaziz\AppData\Local\Temp\opencode\alofoq_extract"

for d in (BR, PROD, BRANDS, CERT):
    os.makedirs(d, exist_ok=True)

# 1) Official logo variants -> branding folder (never modified, only copied)
for src, dst in [
    ("Logo-1.png", "logo-symbol.png"),
    ("Logo-2.png", "logo-arabic.png"),
    ("Logo-3.png", "logo-english.png"),
    ("Logo-4.png", "logo-bilingual.png"),
]:
    shutil.copy(os.path.join(SRC_LOGO, src), os.path.join(BR, dst))

# 2) Favicons / touch icons from the symbol, with breathing room
sym = Image.open(os.path.join(BR, "logo-symbol.png")).convert("RGBA")


def padded(img: Image.Image, ratio: float = 0.14) -> Image.Image:
    w, h = img.size
    p = int(max(w, h) * ratio)
    out = Image.new("RGBA", (w + 2 * p, h + 2 * p), (0, 0, 0, 0))
    out.alpha_composite(img, (p, p))
    return out


pad = padded(sym)
for size, name in [(32, "favicon-32.png"), (192, "favicon-192.png"), (180, "apple-touch-icon.png")]:
    pad.resize((size, size), Image.LANCZOS).save(os.path.join(BR, name))

# 3) Open Graph image (1200x630): light corporate composition, symbol + wordmark
og = Image.new("RGB", (1200, 630), "#F5F8FC")
d = ImageDraw.Draw(og)
d.ellipse([880, -180, 1420, 360], fill="#E3EEFB")
d.ellipse([980, 330, 1380, 730], fill="#D9E9FB")
d.ellipse([-120, 430, 260, 810], fill="#E9F2FC")
sym_big = padded(sym).resize((330, 330), Image.LANCZOS)
og.paste(sym_big, (790, 150), sym_big)

font_bold = font_reg = None
for path, size in [
    ("segoeuib.ttf", 66),
    ("arialbd.ttf", 66),
]:
    try:
        font_bold = ImageFont.truetype(path, size)
        break
    except OSError:
        continue
for path, size in [
    ("segoeui.ttf", 30),
    ("arial.ttf", 30),
]:
    try:
        font_reg = ImageFont.truetype(path, size)
        break
    except OSError:
        continue

d.text((80, 195), "ALOFOQ CCTS", font=font_bold, fill="#0A1E46")
d.text((82, 285), "Telecommunications & communications solutions", font=font_reg, fill="#3D4C66")
d.text((82, 330), "since 1990  —  Jeddah, Kingdom of Saudi Arabia", font=font_reg, fill="#3D4C66")
d.text((82, 430), "www.alofoqccts.com", font=font_reg, fill="#0072CE")
og.save(os.path.join(BR, "og-image.png"), optimize=True)

# 4) Product photography from the company profile (genuine imagery)
phones = Image.open(os.path.join(EX, "p5_img2_581x409.png")).convert("RGBA")
phones_bg = Image.new("RGBA", phones.size, (0, 0, 0, 255))
phones_bg.alpha_composite(phones)
phones_bg.convert("RGB").save(os.path.join(PROD, "mitel-phones.jpg"), quality=88, optimize=True)

ctrl = Image.open(os.path.join(EX, "p5_img1_554x238.png")).convert("RGBA")
ctrl_bg = Image.new("RGBA", ctrl.size, (0, 0, 0, 255))
ctrl_bg.alpha_composite(ctrl)
ctrl_bg.convert("RGB").save(os.path.join(PROD, "mitel-controllers.jpg"), quality=88, optimize=True)

tm = Image.open(os.path.join(EX, "p6_img1_360x360.png")).convert("RGBA")
tm_white = Image.new("RGBA", tm.size, (255, 255, 255, 255))
tm_white.alpha_composite(tm)
tm_up = tm_white.convert("RGB").resize((540, 540), Image.LANCZOS)
tm_up.save(os.path.join(PROD, "telematrix-phones.jpg"), quality=90, optimize=True)

# 5) Mitel logo: black background -> transparent (for light cards)
mit = Image.open(os.path.join(EX, "p5_img3_301x167.png")).convert("RGBA")
px = mit.load()
for y in range(mit.height):
    for x in range(mit.width):
        r, g, b, a = px[x, y]
        if r < 48 and g < 48 and b < 48:
            px[x, y] = (r, g, b, 0)
mit.save(os.path.join(BRANDS, "mitel-logo.png"))

# 6) Certificate scan (embedded original, 978x727)
cert = Image.open(os.path.join(EX, "p9_img1_978x727.png")).convert("RGB")
cert.save(os.path.join(CERT, "mitel-golden-partner-2024.jpg"), quality=88, optimize=True)

print("Assets generated:")
for base in (BR, PROD, BRANDS, CERT):
    for f in sorted(os.listdir(base)):
        p = os.path.join(base, f)
        print(f"  {os.path.relpath(p, ROOT)}  ({os.path.getsize(p) // 1024} KB)")