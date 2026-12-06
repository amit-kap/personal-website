# Personal website: rules for agents

Verify: `npm run lint && npm test && npm run build`

Follows `~/Personal/Projects/_process/develop.md`. `plan.md` is frozen.

## Libraries

Uses Glaze (`@amit-kap/glaze`). A gap, bug or missing token goes to Glaze's backlog, starting with `(from Personal website)`, as `~/Personal/Projects/_process/develop.md` says under "Projects that use another project". Never change Glaze's code here.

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
11. A change in behaviour updates `prd.md` in the same change. A technical choice the prd does not settle gets a numbered entry in `decisions.md`.

## Verify

Run all three, and run the change to see it work.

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
