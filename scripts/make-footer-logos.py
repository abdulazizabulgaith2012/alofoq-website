"""Generate dark-background (footer) logo variants for ALOFOQ CCTS branding.

The standard logo pair (logo-english.png / logo-arabic.png) carries the wordmark
in ink navy (#14213D), which is invisible on the footer's navy background —
that is why the footer currently wraps the logo in a white box.

This script produces inverted variants: only pixels matching the ink-navy
wordmark colour are recoloured to white; the blue emblem, the cyan "CCTS"
word, and all alpha/anti-aliasing are preserved untouched.

Usage:  python scripts/make-footer-logos.py
Reads:  public/assets/branding/logo-{english,arabic}.png
Writes: public/assets/branding/logo-{english,arabic}-footer.png
Idempotent; originals are never modified.
"""

from pathlib import Path

from PIL import Image

BRAND = Path(__file__).resolve().parents[1] / "public" / "assets" / "branding"

INK = (20, 33, 61)  # design-token ink navy #14213D
TOL = 55  # RGB distance threshold for "this pixel is the ink wordmark"
WHITE = (255, 255, 255)


def make_footer_variant(src: Path, dst: Path) -> int:
    im = Image.open(src).convert("RGBA")
    out = im.copy()
    px_in, px_out = im.load(), out.load()
    changed = 0
    ir, ig, ib = INK
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = px_in[x, y]
            if a == 0:
                continue
            dist = ((r - ir) ** 2 + (g - ig) ** 2 + (b - ib) ** 2) ** 0.5
            if dist <= TOL:
                px_out[x, y] = (*WHITE, a)
                changed += 1
    out.save(dst)
    return changed


def main() -> None:
    for stem in ("logo-english", "logo-arabic"):
        src = BRAND / f"{stem}.png"
        dst = BRAND / f"{stem}-footer.png"
        n = make_footer_variant(src, dst)
        print(f"{src.name} -> {dst.name}: {n} px recoloured, {dst.stat().st_size} bytes")


if __name__ == "__main__":
    main()
