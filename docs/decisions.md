# Personal website: decisions

Technical choices the prd does not settle. Numbered, never renumbered; a changed choice gets a new entry that names the one it replaces.

1. 2026-05-18 `src/content/cv.md` is the single source for the CV and workplace metadata, and the `/cv` page is printable.
2. 2026-08-27 Host on Cloudflare Pages at amitkap.com, with the build configured in the Cloudflare dashboard, not in a workflow file. Pushing to `main` deploys.
3. 2026-08-29 Prerender every public route to static HTML with its own metadata (PR #6 `seo-prerender-cloudflare`).
4. 2026-10-04 Prerender writes `about.html`, not `about/index.html`, because Cloudflare Pages redirected directory routes to a trailing slash (`/about` to 308 to `/about/`), which contradicted the canonical URLs and the sitemap.
5. 2026-10-04 Send `X-Robots-Tag: noindex` on `*.pages.dev` from `public/_headers`, to keep the Pages hostnames out of search.
6. 2026-10-04 Use Umami Cloud, limited to `amitkap.com` with `data-domains`, because it is cookieless (no consent banner) and local dev and preview builds should not count. Contact links get `data-umami-event` attributes.
7. 2026-10-04 Turn on Cloudflare Web Analytics for Core Web Vitals and keep Umami as the source for visitors and events, because Cloudflare Account analytics counts bots and overstates visitors.
8. 2026-10-04 Redirect www to the root with a Cloudflare rule (`https://www.*` to `https://${1}`, 301, query string kept). The "www might not be proxied" warning was ignored because www is a Pages custom domain.
9. 2026-10-13 Build the UI on Glaze (`@amit-kap/glaze`). A custom theme `personal-website` carries the palette, radii, type and elevation. Edit `src/theme/personal-website.config.json` and regenerate; never edit the generated `personal-website.css`.
10. 2026-10-13 Orange is Glaze's `primary`, because Glaze's `accent` is a neutral hover fill (`text-accent` became `text-primary`).
11. 2026-10-13 Dark mode is the `.dark` class managed by Glaze's `ThemeProvider`, replacing the hand-set `data-theme="dark"`. The pre-paint script in `index.html` is generated from `src/theme/options.ts` by `themeScript()`.
12. 2026-10-13 Keep the floating nav pill, `text-link` and the Human/Agent switch as site-specific components, and keep all existing animation.
13. 2026-10-13 Move the saved theme preference from the `theme` key to `portfolio-theme`. A visitor who chose dark sees light mode once.
14. 2026-10-14 Home is matched one to one to the Paper design (`docs/redesign/home-spec.md`), including copy that looks like a typo. Only the allowed differences in the spec may differ.
15. 2026-10-14 The site is dark only, for now, and the theme toggle is gone. This replaces the Glaze `ToggleGroup` theme toggle from 11. Every colour is a token, so a light theme can come later.
16. 2026-10-14 Move the saved theme preference to `portfolio-theme-v2`, so any saved choice resets once. This replaces the key in 13.
17. 2026-10-14 Use Inter Variable for headings and body, with the optical-size axis loaded (`opsz.css`), so text widths match the design.
18. 2026-10-14 Add site inks for Paper values with no Glaze role: `bright` (white), `ink-soft`, `dim` and `copy-border`.
19. 2026-10-14 Keep Home copy in `src/content/home.json`, which `scripts/generate-llms.mjs` also reads.
20. 2026-10-14 Remove the "Agent view" footer link. `/agent` still exists.
21. 2026-10-27 Verify Google Search Console as a Domain property with a `google-site-verification` TXT record. Keep the record; removing it unverifies the property.
22. 2026-11-05 Serve the new Shift film under a new filename, so cached copies of the old one are bypassed.
23. Date not recorded: only companies with a work page in `src/App.tsx` get a `/work/<slug>` route (now Shift, Veriti and Check Point). The others appear on the CV only.
24. Date not recorded: `/blog` is hidden and redirects home. Its route entry is to be restored with the route.
25. Date not recorded: assets ship only if they are referenced in the manifests in `src/lib/content.ts`.
26. 2026-11-25 Light and dark follow the browser's setting, live. This replaces the dark-only choice in 15.
27. 2026-12-08 Prerender each route's page content into its static HTML with `react-dom/server` (`renderToString` of `src/entry-server.tsx`, built by Vite's SSR build inside `scripts/prerender.mjs`), and hydrate it with `hydrateRoot`. Chosen over a headless-browser snapshot because the pages render synchronously from build-time content, so no browser is needed in the Cloudflare build. Browser-only values (Tel Aviv time, theme switch state, saved case-study text size, the live Shift app) fill in right after hydration through `useHydrated()`. `/agent` embeds its `llms-full.txt` text as JSON so it hydrates with the same text. The 404 page stays an empty shell. Extends 3.
28. 2026-12-28 `scripts/siteVersion.ts` reads the footer's version and build number when Vite starts, and `define` puts them in the client and prerender builds alike. In a shallow clone it first fetches the full history (commits only), because the count would be wrong. If that fails, the footer shows the version alone and the build goes on, so a deploy never stops for it.
