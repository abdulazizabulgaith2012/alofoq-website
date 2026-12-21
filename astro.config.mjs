import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	// TODO: replace with the production domain when known (one-line change).
	site: 'https://www.alofoqccts.com',
	trailingSlash: 'never',
	integrations: [sitemap()],
	vite: {
		plugins: [tailwindcss()],
	},
});