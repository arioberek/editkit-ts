# editkit docs

Documentation site for [`editkit`](../../packages/editkit/). Built with [Fumadocs](https://fumadocs.dev) on Next.js. Deployed to Cloudflare Workers as a static export.

## Local development

```bash
# from the repo root:
bun install
bun run docs            # next dev on http://localhost:3000

# or directly:
cd apps/docs && bun run dev
```

## Build

```bash
# from the repo root:
bun run docs:build      # turbo runs the editkit build first, then next build

# or:
bunx turbo run build --filter=editkit-docs
```

## Content

All pages live in [`content/docs/`](./content/docs) as MDX. The sidebar order is controlled
by [`content/docs/meta.json`](./content/docs/meta.json).

Adding a page:

1. Drop `content/docs/<section>/<slug>.mdx` with frontmatter:

   ```mdx
   ---
   title: My new page
   description: Short one-liner used as the page subtitle and SEO description.
   ---

   ...your MDX...
   ```

2. Add the slug (e.g. `recipes/my-new-page`) to `content/docs/meta.json` in the order it
   should appear in the sidebar.

3. `bun run docs` will hot-reload it.

## Deployment

The site is a static export (`output: "export"` in `next.config.mjs`) served by Cloudflare
Workers static assets. [`wrangler.jsonc`](./wrangler.jsonc) names the Worker (`editkit-docs`),
points it at `./out` and attaches the custom domain `editkit.arielton.com`.

```bash
# from the repo root: build the export into apps/docs/out
bun run docs:build

# then, from apps/docs:
bun run preview         # wrangler dev, serves ./out locally
bun run deploy          # wrangler deploy, uploads ./out to production
```

`bun run deploy` needs a Cloudflare login (`bunx wrangler login`) or the
`CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` environment variables. It uploads
whatever is in `out/`, so build first. There is no automatic deploy on push.

Response headers (cache, security, `noindex` on the workers.dev hostname) live in
[`public/_headers`](./public/_headers), which the build copies into `out/`.

## Why Fumadocs

- Modern aesthetic out of the box (Tailwind 4, Radix-based components, OG image
  generation)
- First-class TypeScript API generation (we may wire this in later via
  `fumadocs-typescript`)
- MDX everywhere — no JSON config to author content
- Built-in search via Orama; no Algolia account needed
- App Router-native; ships with React Server Components
