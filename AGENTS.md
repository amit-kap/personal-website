# Personal website

The develop process is in `../AGENTS.md`. Read it first.

Verify: `npm run lint && npm test && npm run build`

## Rules
1. The site uses Glaze (`@amit-kap/glaze`). Never change Glaze's code here. A gap, bug or missing token goes to Glaze's backlog in `../glaze`, starting with `(from Personal website)`.
2. Keep the `google-site-verification` TXT record on the root of amitkap.com. Removing it unverifies Search Console.
3. `src/content/cv.md` is the single source for the CV and workplace metadata. Home copy lives only in `src/content/home.json`, which `scripts/generate-llms.mjs` also reads.
4. Add assets only through the manifests in `src/lib/content.ts`. Assets not referenced there are not built.
5. Never hand-edit the generated `personal-website.css`. Edit `src/theme/personal-website.config.json` and regenerate with `npx glaze theme src/theme/personal-website.config.json`.
6. Keep the pre-paint script in `index.html` in step with `src/theme/options.ts` (`themeScript()`).
7. Every colour is a token. For a value with no Glaze role, add a site ink.
8. Home matches the Paper design one to one (`docs/redesign/home-spec.md`). Do not "improve" it, including copy that looks like a typo.
9. Every new contact link gets its `data-umami-event` attribute.
10. Prerender writes `<route>.html`, never `<route>/index.html`.
11. `public/_headers` keeps `*.pages.dev` as `noindex`. `public/_redirects` keeps only the legacy `/writing` redirect.
12. A change in behaviour updates `docs/prd.md` in the same change. A technical choice the prd does not settle gets a numbered entry in `docs/decisions.md`.
13. Settings made outside the repo (Cloudflare, Umami, Search Console) are recorded in `docs/outside-settings.md`.
