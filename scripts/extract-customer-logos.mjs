/**
 * Extracts all customer logos from public/assets/images/clients/ as PNGs
 * into customer-logos-png/, preserving original filenames.
 *
 * SVG -> rendered to raster (density 300, capped at 1600px)
 * PNG -> copied through as PNG
 * JPG/WEBP/Others -> converted to PNG (flattened onto white if opaque)
 *
 * Run: node scripts/extract-customer-logos.mjs
 */
import sharp from "sharp";
import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SRC = path.join(ROOT, "public", "assets", "images", "clients");
const OUT = path.join(ROOT, "customer-logos-png");

await mkdir(OUT, { recursive: true });

const files = (await readdir(SRC)).filter((f) => !f.startsWith("."));
let count = 0;

for (const file of files.sort()) {
	const src = path.join(SRC, file);
	const ext = path.extname(file).toLowerCase();
	const base = path.basename(file, ext);
	const dest = path.join(OUT, base + ".png");

	let pipeline = sharp(src);
	try {
		if (ext === ".svg") {
			// Render vector at 300dpi, capped at 1600px on the long edge.
			pipeline = sharp(src, { density: 300 }).resize({
				width: 1600,
				withoutEnlargement: true,
				fit: "inside",
			});
		} else if (ext === ".png") {
			// Already PNG; re-encode without touching transparency.
			pipeline = sharp(src);
		} else {
			// JPG / WEBP etc: convert, flatten onto white.
			pipeline = sharp(src).flatten({ background: "#ffffff" });
		}
		await pipeline.png({ compressionLevel: 9 }).toFile(dest);
		console.log(`OK   ${file} -> customer-logos-png/${base}.png`);
		count++;
	} catch (err) {
		console.error(`FAIL ${file}: ${err.message}`);
	}
}

console.log(`\nExtracted ${count} logos into customer-logos-png/`);
