"""Generate WebP companions for the site's product photos and client logos.

Run (from the repo root or anywhere):
    python scripts/optimize_images.py

Behaviour:
- Scans public/assets/images/products/ and public/assets/images/clients/
  (recursively) for .jpg / .jpeg / .png files.
- Writes a WebP sibling (same stem, .webp extension) next to each original.
  Originals are NEVER deleted or modified.
- Resize policy (long edge, aspect ratio preserved, never upscaled):
    * clients  -> 512 px, unless the image is referenced somewhere outside
                  the client grid (src/data/customers.ts), in which case 1000 px
    * products -> 1000 px
  Usage is decided by scanning every text file under src/ for the image stem.
- Encoding: clients (flat-colour logos) quality=90 method=6;
            products (photography)      quality=82 method=5.
- Prints a per-file table (original bytes -> WebP bytes, % saved) plus totals.
- Idempotent: re-running simply overwrites the .webp siblings again.
"""

from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMAGES = ROOT / "public" / "assets" / "images"
SRC = ROOT / "src"

# Domain -> (directory, resize cap in px, webp quality, webp method)
DOMAINS = {
	"clients": (IMAGES / "clients", 512, 90, 6),
	"products": (IMAGES / "products", 1000, 82, 5),
}

# Files under src/ whose references count as "inside the client grid / product
# carousel". A client image referenced only from here keeps the 512 px cap;
# any other reference forces the 1000 px cap. Product images always use 1000 px.
GRID_REFERENCES = {
	"src/data/customers.ts",  # the CUSTOMERS data consumed by CustomerGrid
}

SCAN_EXTENSIONS = {".astro", ".ts", ".tsx", ".js", ".mjs", ".css", ".md"}
IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png"}


def source_texts() -> dict[str, str]:
	"""Return {repo-relative path: text} for every text source under src/."""
	texts: dict[str, str] = {}
	for path in sorted(SRC.rglob("*")):
		if path.is_file() and path.suffix.lower() in SCAN_EXTENSIONS:
			try:
				texts[path.relative_to(ROOT).as_posix()] = path.read_text(encoding="utf-8")
			except (UnicodeDecodeError, OSError):
				continue
	return texts


def referenced_outside_grid(stem: str, texts: dict[str, str]) -> bool:
	"""True if the image (matched by stem) is referenced from a src/ file
	that is not one of the known grid/carousel data files."""
	hits = [rel for rel, text in texts.items() if stem in text]
	return any(rel not in GRID_REFERENCES for rel in hits)


def resize_cap(domain: str, stem: str, texts: dict[str, str]) -> int:
	"""Long-edge cap for one image, applying the outside-grid escalation."""
	directory, default_cap, _quality, _method = DOMAINS[domain]
	if domain == "clients" and referenced_outside_grid(stem, texts):
		return 1000
	return default_cap


def convert(path: Path, domain: str, texts: dict[str, str]) -> tuple[int, int] | None:
	"""Write the .webp sibling for `path`; return (original bytes, webp bytes)."""
	stem = path.stem
	directory, _cap, quality, method = DOMAINS[domain]
	cap = resize_cap(domain, stem, texts)

	with Image.open(path) as im:
		im.load()
		width, height = im.size
		longest = max(width, height)
		if longest > cap:
			scale = cap / longest
			size = (max(1, round(width * scale)), max(1, round(height * scale)))
			im = im.resize(size, Image.LANCZOS)
		# Keep transparency; flatten opaque sources to RGB.
		has_alpha = im.mode in ("RGBA", "LA") or (
			im.mode == "P" and "transparency" in im.info
		)
		out = im.convert("RGBA" if has_alpha else "RGB")
		target = path.with_suffix(".webp")
		out.save(target, "WEBP", quality=quality, method=method)

	return path.stat().st_size, target.stat().st_size


def main() -> int:
	texts = source_texts()
	rows: list[tuple[str, int, int]] = []  # (relative path, before, after)

	for domain, (directory, _cap, _quality, _method) in DOMAINS.items():
		if not directory.is_dir():
			print(f"warning: {directory} not found, skipping", file=sys.stderr)
			continue
		for path in sorted(directory.rglob("*")):
			if not path.is_file() or path.suffix.lower() not in IMAGE_EXTENSIONS:
				continue
			before, after = convert(path, domain, texts)
			rows.append((path.relative_to(ROOT).as_posix(), before, after))

	if not rows:
		print("No .jpg/.jpeg/.png images found under the scanned directories.")
		return 0

	name_width = max(len(name) for name, _, _ in rows)
	total_before = total_after = 0
	print(f"{'image':<{name_width}}  {'original':>10}  {'webp':>10}  {'saved':>7}")
	for name, before, after in rows:
		total_before += before
		total_after += after
		saved = (before - after) / before * 100 if before else 0.0
		print(f"{name:<{name_width}}  {before:>10,}  {after:>10,}  {saved:>6.1f}%")
	print("-" * (name_width + 33))
	saved_total = (total_before - total_after) / total_before * 100 if total_before else 0.0
	print(f"{'TOTAL':<{name_width}}  {total_before:>10,}  {total_after:>10,}  {saved_total:>6.1f}%")
	return 0


if __name__ == "__main__":
	raise SystemExit(main())
