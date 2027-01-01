"""Rebuild crisp header and footer logos from the small official PNGs.

The sources in scripts/logo-source/ come from the client's "New Logo" document
(2027-01-01) and are only about 500 px wide with pale fringes. The lettering inks have almost no red, so the red channel over white
gives exact edge coverage. That mask is enlarged smoothly and firmed up, and the ink
colour is extended under the edges. The emblem comes from logo-symbol.png, which
holds the same drawing at a higher resolution. The footer version fades navy to white.

Usage:  python scripts/make-logos.py
Writes: public/assets/branding/logo-{english,arabic}-{header,footer}.webp
If a vector original turns up, use that instead and delete this script.
"""

from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

BRAND = Path(__file__).resolve().parents[1] / "public" / "assets" / "branding"
SRC = Path(__file__).resolve().parent / "logo-source"
UP, OUT = 6, 2
WORDMARK_X = {"english": 167, "arabic": 179}  # emblem ends, lettering starts


def smooth(x, lo, hi):
    t = np.clip((x - lo) / (hi - lo), 0, 1)
    return t * t * (3 - 2 * t)


def up(channel):
    im = Image.fromarray(channel.astype(np.float32), "F")
    return np.asarray(im.resize((im.width * UP, im.height * UP), Image.BICUBIC))


def blur(a, r):
    """Box blur three times: close to a Gaussian, and works on floats."""
    for _ in range(3):
        for axis in (0, 1):
            p = np.pad(a, [(r + 1, r) if i == axis else (0, 0) for i in (0, 1)], mode="edge").cumsum(axis)
            n = a.shape[axis]
            a = (np.take(p, range(2 * r + 1, 2 * r + 1 + n), axis) - np.take(p, range(n), axis)) / (2 * r + 1)
    return a


def spread(rgb, solid):
    """Ink colour from solid pixels only, extended outwards under the soft edges."""
    ink = np.zeros_like(rgb)
    known = np.zeros_like(solid)
    for r in (0, 1, 2, 5):
        w = solid if r == 0 else blur(solid, r)
        for c in range(3):
            v = rgb[..., c] * solid if r == 0 else blur(rgb[..., c] * solid, r)
            ink[..., c] = np.where((known == 0) & (w > 1e-3), v / np.maximum(w, 1e-3), ink[..., c])
        known = np.maximum(known, w > 1e-3)
    return ink


def load(name):
    return np.asarray(Image.open(SRC / name).convert("RGBA")).astype(float)


def upscale(ink):
    return np.clip(np.stack([up(ink[..., c]) for c in range(3)], -1), 0, 255)


def finish(colour, alpha, size):
    """Premultiplied resize, so no colour leaks in from transparent pixels."""
    pre = np.dstack([colour * alpha[..., None], alpha * 255])
    out = np.stack([np.asarray(Image.fromarray(pre[..., c].astype(np.float32), "F").resize(size, Image.LANCZOS)) for c in range(4)], -1)
    a = np.clip(out[..., 3:], 0, 255)
    return np.dstack([np.clip(out[..., :3] / np.maximum(a / 255, 1e-3), 0, 255), a])


def emblem():
    src = load("logo-symbol.png")
    al = src[..., 3]
    ys, xs = np.where(al > 40)
    box = np.s_[ys.min() - 3 : ys.max() + 4, xs.min() - 3 : xs.max() + 4]
    src, al = src[box], al[box] / 255
    # Drop the outermost, pale ring of pixels from the colour source.
    core = (np.asarray(Image.fromarray((al * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3))) > 245).astype(float)
    faint = (al > 0.93) & (blur(core, 1) < 0.02)  # the tiny pale squares have no core
    ink = upscale(spread(src[..., :3], np.maximum(core, faint)))
    alpha = smooth(blur(up(al), 1), 0.42, 0.92)
    h, w = alpha.shape
    yy, xx = np.mgrid[0:h, 0:w]
    squares = (xx / w > 0.72) & (yy / h < 0.41)
    white = (1 - smooth(ink[..., 2], 125, 195))[..., None] * (ink[..., :1] < 90)
    target = np.where(squares[..., None], np.array([70.0, 175, 250]), 255.0)
    return ink, ink * (1 - white) + target * white, alpha


def rebuild(lang):
    src = load(f"logo-{lang}.png")
    a = src[..., 3:] / 255
    rgb = src[..., :3] * a + 255 * (1 - a)
    cover = np.clip((255 - rgb[..., 0]) / 243, 0, 1)
    split = WORDMARK_X[lang]
    cover[:, :split] = 0
    ink = upscale(spread(rgb, (cover > 0.93).astype(float)))
    alpha = smooth(blur(up(cover), 1), 0.3, 0.7)
    white = (1 - smooth(ink[..., 2], 110, 165))[..., None]
    size = (src.shape[1] * OUT, src.shape[0] * OUT)

    # Place the emblem exactly where the small one sits.
    ys, xs = np.where(src[:, :split, 3] > 40)
    e_ink, e_foot, e_alpha = emblem()
    pad = (xs.max() - xs.min() + 1) * 3 / (e_alpha.shape[1] / UP - 6)
    x0, x1 = round((xs.min() - pad) * OUT), round((xs.max() + 1 + pad) * OUT)
    eh = round((x1 - x0) * e_alpha.shape[0] / e_alpha.shape[1])
    y0 = round((ys.min() + ys.max() + 1) / 2 * OUT - eh / 2)

    for name, colour, e in (("header", ink, e_ink), ("footer", ink * (1 - white) + 255 * white, e_foot)):
        im = Image.fromarray(finish(colour, alpha, size).round().astype(np.uint8), "RGBA")
        mark = Image.fromarray(finish(e, e_alpha, (x1 - x0, eh)).round().astype(np.uint8), "RGBA")
        im.alpha_composite(mark, (x0, y0))
        dst = BRAND / f"logo-{lang}-{name}.webp"
        im.save(dst, quality=92, method=6)
        print(dst.name, im.size, dst.stat().st_size)


for lang in ("english", "arabic"):
    rebuild(lang)
