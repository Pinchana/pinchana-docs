// @ts-check
import { defineConfig } from 'astro/config';
import press from '@fumapress/astro';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
	site: 'https://docs.pinchana.cc',
	trailingSlash: 'always',
	redirects: {
		'/deployment/web': '/start/web-interface/',
		'/self-hosting/web-development': '/self-hosting/contributing/',
	},
	integrations: [
		press({ collections: { docs: { dir: 'src/content/docs' } } }),
	],
	vite: { plugins: [tailwindcss()] },
});
