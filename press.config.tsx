import { getCollection } from 'astro:content';
import { toFumadocsSource } from '@fumadocs/astro/source';
import { createPress } from '@fumapress/astro/config';
import { agentsPlugin } from './src/agents';
import pinchanaIcon from './src/assets/pinchana.svg?url&no-inline';

export default createPress(
	toFumadocsSource(await getCollection('docs'), await getCollection('meta')),
).plugins(agentsPlugin).config({
	site: {
		name: 'Pinchana Docs',
		git: { user: 'Pinchana', repo: 'pinchana-docs', branch: 'main', rootDir: '.' },
	},
	head: [{ tag: 'link', attrs: { rel: 'icon', type: 'image/svg+xml', href: pinchanaIcon } }],
	ui: {
		layoutProps: {
			nav: {
				title: (
					<span className="inline-flex items-center gap-2.5">
						<span
							className="size-5 bg-current"
							style={{ mask: `url("${pinchanaIcon}") center / contain no-repeat` }}
							aria-hidden="true"
						/>
						Pinchana Docs
					</span>
				),
			},
			links: [{ text: 'Pinchana Web', url: 'https://pinchana.cc', external: true }],
		},
	},
});
