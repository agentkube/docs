# Agentkube docs

The documentation site for [Agentkube](https://github.com/agentkube/agentkube), built with [Starlight](https://starlight.astro.build).

## Run it on your computer

You need Node.js 22.23.4 or later.

```bash
npm install
npm run dev
```

Search only works in the built site:

```bash
npm run build
npm run preview
```

## Edit the docs

- Pages are in `src/content/docs`. The file path is the page address.
- Screenshots are in `src/assets/screenshots`. Add one with `<Screenshot file="name.png" alt="What it shows" />`.
- The menu is in `astro.config.mjs`.

## Publish

The site is the `agentkube-docs` Worker on Cloudflare, set up in `wrangler.jsonc`. The `docs.agentkube.com` domain is connected in the Cloudflare dashboard, under the Worker's **Domains** tab.

```bash
npm run build
npx wrangler@4.177.0 deploy
```

Old addresses are redirected in `public/_redirects`. Security headers are in `public/_headers`.
