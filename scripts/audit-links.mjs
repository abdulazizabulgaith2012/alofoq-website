// Internal-link + sitemap audit for the built site. Run: node scripts/audit-links.mjs
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const htmlFiles = [];
(function walk(d) {
	for (const f of readdirSync(d)) {
		const p = join(d, f);
		if (statSync(p).isDirectory()) walk(p);
		else if (f.endsWith('.html')) htmlFiles.push(p);
	}
})(dist);

const exists = (u) => {
	if (!u.startsWith('/')) return true;
	const clean = u.split('#')[0].split('?')[0];
	if (clean === '/') return existsSync(join(dist, 'index.html'));
	return (
		existsSync(join(dist, clean)) ||
		existsSync(join(dist, clean, 'index.html')) ||
		existsSync(join(dist, `${clean}.html`))
	);
};

let bad = 0;
for (const f of htmlFiles) {
	const html = readFileSync(f, 'utf8');
	const hrefs = [...html.matchAll(/href="(\/[^"#]*)"/g)].map((m) => m[1]);
	for (const h of new Set(hrefs)) {
		if (!exists(h)) {
			console.log('BROKEN', f, '->', h);
			bad++;
		}
	}
}
console.log(bad === 0 ? `ALL INTERNAL LINKS OK (${htmlFiles.length} pages)` : `${bad} broken links`);

const sitemapPath = join(dist, 'sitemap-0.xml');
if (existsSync(sitemapPath)) {
	const sitemap = readFileSync(sitemapPath, 'utf8');
	const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
	console.log(`sitemap urls: ${urls.length}`);
}