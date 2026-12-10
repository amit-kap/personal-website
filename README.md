# Personal website

> For people hiring or working with me: my product design portfolio at amitkap.com, with case studies, writing and my CV.

The old README, with the content layout, deploy details and analytics, is in `docs/guide.md`.

## Run

```bash
npm run dev
```

Checks:

```bash
npm run lint
npm test
npm run build
```

Other commands:

1. `npm run preview` serves the build.
2. `npm run test:watch` runs the tests as you edit.
3. `npm run llms`, `npm run sitemap` and `npm run prerender` run one build step.
4. `npm run cv:pdf` builds the CV PDF.
5. `npm run deck:shift` runs `scripts/build-shift-embed.mjs`.

`npm run build` runs `llms`, `sitemap`, `tsc -b`, `vite build`, then `prerender`.

## Install

```bash
npm ci
```

## Deploy

Pushing to `main` deploys through Cloudflare Pages, which builds `npm run build` and serves `dist`. The build is configured in the Cloudflare dashboard, not in a workflow file. The site is live at https://amitkap.com.
