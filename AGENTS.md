# Personal website: rules for agents

Verify: `npm run lint && npm test && npm run build`

This project follows the Projects develop flow (`~/Personal/Projects/_process/develop.md`) as a product in the iterate phase, version 1.0.

## Start of every session

1. Read this file, the concept header in `concept.md`, and `backlog.md`.
2. Triage the Inbox in `backlog.md` if it has new lines (develop.md I2).
3. Never read `changelog.md` or `decisions.md` whole. Search them for the ID or number you need.

A change in behaviour updates `prd.md` in the same PR. A technical choice the prd does not settle gets a numbered entry in `decisions.md`. `plan.md` is frozen.

## End of every session

1. Update the concept header in `concept.md`: `next`, `open`, `version`, `updated`.
2. Add any new finding to the `backlog.md` Inbox rather than doing it now.
3. For a finished item, remove it from `backlog.md` and add one line under **Unreleased** in `changelog.md`.

## Libraries

Uses Glaze (`@amit-kap/glaze`). A gap, bug or missing token goes to Glaze's backlog as develop.md section 11 says, starting with `(from Personal website)`, committed and pushed to Glaze's `main` at once (develop.md section 11). Never change Glaze's code here.

## Hard rules

1. Keep the `google-site-verification` TXT record on the root of amitkap.com. Removing it unverifies Search Console.
2. `src/content/cv.md` is the single source for the CV and workplace metadata. Home copy lives only in `src/content/home.json`, which `scripts/generate-llms.mjs` also reads.
3. Add assets only through the manifests in `src/lib/content.ts`. Assets not referenced there are not built.
4. Never hand-edit the generated `personal-website.css`. Edit `src/theme/personal-website.config.json` and regenerate with `npx glaze theme src/theme/personal-website.config.json`.
5. Keep the pre-paint script in `index.html` in step with `src/theme/options.ts` (`themeScript()`).
6. Every colour is a token. For a value with no Glaze role, add a site ink.
7. Home matches the Paper design one to one (`docs/redesign/home-spec.md`). Do not "improve" it, including copy that looks like a typo.
8. Every new contact link gets its `data-umami-event` attribute.
9. Prerender writes `<route>.html`, never `<route>/index.html`.
10. `public/_headers` keeps `*.pages.dev` as `noindex`. `public/_redirects` keeps only the legacy `/writing` redirect.
11. Merges into `main` are squash merges, one item per branch and PR.

## Verify

Run all three. Done means all pass and the change was run and seen to work.

1. `npm run lint`
2. `npm test`
3. `npm run build`

## Commands

- `npm ci` installs.
- `npm run dev` starts the dev server.
- `npm run build` runs `llms`, `sitemap`, `tsc -b`, `vite build`, then `prerender`.
- `npm run preview` serves the build.
- `npm run lint`, `npm test`, `npm run test:watch`.
- `npm run llms`, `npm run sitemap`, `npm run prerender` run one build step.
- `npm run cv:pdf` builds the CV PDF.
- `npm run deck:shift` runs `scripts/build-shift-embed.mjs`.

## Deploy

Pushing to `main` deploys through Cloudflare Pages, which builds `npm run build` and serves `dist`. The build is configured in the Cloudflare dashboard, not in a workflow file.

Settings made outside the repo (Cloudflare, Umami, Search Console) are recorded in `changelog.md`.
