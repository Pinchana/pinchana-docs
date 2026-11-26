# Pinchana Docs

Public documentation for [Pinchana API](https://github.com/Pinchana/pinchana-api) and [Pinchana Web](https://github.com/Pinchana/pinchana-web). This repository builds static files with Astro and Fumadocs' Neutral theme for [docs.pinchana.cc](https://docs.pinchana.cc).

## Run locally

Use Bun and Node.js 22.23.4 or newer.

```sh
bun install --frozen-lockfile
bun run dev:foreground
```

Open `http://localhost:4321`. Use `bun run dev` for Astro's background server, and `bunx astro dev stop` to stop it.

## Edit and verify

Write pages in `src/content/docs/`. Each page has a frontmatter title and description. Use the nearest `meta.json` to order pages in the sidebar. Verify API and Web examples against the public code and keep example credentials as placeholders.

```sh
bun run check
bun run build
bun run preview
```

The production export lives in `dist/`, including the local search index. Use [Build and serve these docs](src/content/docs/deployment/docs.mdx) to run it with Compose and Nginx.

## Plain-text docs for agents

Start at `/agents.txt` for the page index. Add `agents.txt` to a docs page URL to read a plain-text copy, for example `/start/python/agents.txt`. The build generates these files from the same source as the site and advertises them in each page's HTML head. Fumadocs also publishes `/llms.txt` and `/llms-full.txt`.
