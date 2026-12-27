import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	// Canonical origin = the live Vercel deployment. When the custom domain
	// alofoqccts.com is purchased and pointed here, change this to
	// 'https://www.alofoqccts.com' AND update SITE.url in src/data/site.ts
	// (sitemap, canonicals, OG tags and JSON-LD all derive from these two).
	site: 'https://alofoq-website1.vercel.app',
	trailingSlash: 'never',
	integrations: [sitemap()],
	vite: {
		plugins: [tailwindcss()],
	},
});