import type { Plugin } from '@fumapress/astro/config';

const indexPath = '/agents.txt';

function agentsPath(pageUrl: string) {
	return `${pageUrl.replace(/\/$/, '')}${indexPath}`;
}

export const agentsPlugin: Plugin = {
	name: 'pinchana:agents',
	async routes({ createApi }) {
		const loader = await this.getLoader();
		const pages = await Promise.all(loader.getPages().map(async (page) => ({
			page,
			data: await this.getPageData(page),
		})));
		const publicPages = pages.filter(({ data }) => !data.noindex);
		const directory = publicPages
			.filter(({ page }) => page.url !== '/')
			.map(({ page, data }) => {
				const url = this.absoluteUrl(agentsPath(page.url));
				const description = data.description ? ` — ${data.description}` : '';
				return `- [${data.title}](${url})${description}`;
			})
			.join('\n');

		for (const { page, data } of publicPages) {
			createApi({
				path: agentsPath(page.url),
				render: 'static',
				GET: async () => {
					const body = await this.getPageText(page);
					if (body === undefined) throw new Error(`Missing page text for ${page.url}`);
					const canonical = this.absoluteUrl(page.url);
					const description = data.description ? `\n\n${data.description}` : '';
					const navigation = page.url === '/'
						? `## Documentation pages\n\n${directory}`
						: `[Documentation index](${this.absoluteUrl(indexPath)})`;
					const text = `# ${data.title}\n\n[Canonical page](${canonical})${description}\n\n${body.trim()}\n\n${navigation}\n`;
					return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
				},
			});
		}
	},
	async head({ page }) {
		if (!page || (await this.getPageData(page)).noindex) return;
		return [{
			tag: 'link',
			attrs: {
				rel: 'alternate',
				type: 'text/plain',
				title: 'agents.txt',
				href: this.absoluteUrl(agentsPath(page.url)),
			},
		}];
	},
};
