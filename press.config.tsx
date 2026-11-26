import { getCollection } from 'astro:content';
import { toFumadocsSource } from '@fumadocs/astro/source';
import { createPress } from '@fumapress/astro/config';
import { agentsPlugin } from './src/agents';

export default createPress(
	toFumadocsSource(await getCollection('docs'), await getCollection('meta')),
).plugins(agentsPlugin).config({
	site: {
		name: 'Pinchana Docs',
		git: { user: 'Pinchana', repo: 'pinchana-docs', branch: 'main', rootDir: '.' },
	},
	head: [{ tag: 'link', attrs: { rel: 'icon', href: '/favicon.svg' } }],
	ui: {
		layoutProps: {
			nav: {
				title: (
					<span className="inline-flex items-center gap-2.5">
						<span className="pinchana-mark size-5" aria-hidden="true" />
						Pinchana Docs
					</span>
				),
			},
			links: [{ text: 'Pinchana Web', url: 'https://pinchana.cc', external: true }],
		},
	},
});
