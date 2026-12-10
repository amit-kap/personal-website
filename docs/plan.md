# Personal website: build plan

The record of how the site was built, up to 1.0 (2026-12-03). Frozen: later work is in backlog.md and changelog.md.

## Approach

Stack:

- React 19, Vite 8, TypeScript, React Router 7.
- Tailwind 4 and the Glaze library (`@amit-kap/glaze`, `^0.3.0`) for UI. Inter Variable for type.
- `gsap` and `lenis` for motion and smooth scroll; `react-markdown` with `remark-gfm` for content.
- Vitest with Testing Library, and ESLint, for checks.

Content model, all in markdown or JSON under `src/content`:

1. `cv.md` is the single source for the CV and workplace metadata.
2. `experience/<slug>/work.md` holds each product story's card copy, ordering and `blurb`.
3. `writing/<slug>/index.md` holds each article, its cover reference, `work` and `excerpt`.
4. `home.json` holds the Home copy. `workWithMe.json` sits beside it.
5. Assets are used only through the manifests in `src/lib/content.ts`.

Build pipeline, `npm run build`, in order:

1. `npm run llms` writes the `llms` file (reads `src/content/home.json` too).
2. `npm run sitemap` writes `sitemap.xml`.
3. `tsc -b` and `vite build` produce `dist`.
4. `npm run prerender` writes one static HTML file per public route, with its metadata, and the 404 page.

Routes and their metadata come from `scripts/site-routes.mjs`. The Vite base path is `/`.

Hosting: Cloudflare Pages at amitkap.com, served from `dist`.

## Risks

1. Directory routes get a trailing-slash redirect on Pages, which contradicts canonical URLs and the sitemap. Guard: prerender writes `<route>.html`.
2. The Pages hostnames get indexed. Guard: `public/_headers` sends `X-Robots-Tag: noindex` on `*.pages.dev`.
3. Removing the `google-site-verification` TXT record unverifies the Search Console property. Guard: keep the record.
4. Cloudflare Account analytics counts bots and overstates visitors. Guard: use Umami for people.
5. The generated Glaze theme CSS drifts from its config, or the pre-paint script in `index.html` drifts from `src/theme/options.ts`. Guard: edit `src/theme/personal-website.config.json`, regenerate, and keep `themeScript()` output in step.
6. Home drifts from the Paper design. Guard: the Paper design is the spec; match it one to one (`docs/redesign/home-spec.md`).
7. Visitors see a cached old Shift film. Guard: the new film is served under a new filename.
8. A contact link ships without a click event. Guard: every new contact link gets its `data-umami-event` attribute.

## Milestones

Each line is a dated chapter of the history, from `CHANGELOG.md` and the git log.

- [x] 1. 2026-05-03 first build: Vite, React and TypeScript scaffold, Tailwind and Vitest, content module, CV page, Work index and detail pages, GitHub Pages deployment, design spec and implementation plan.
- [x] 2. 2026-05-15 to 2026-05-20 writing and CV: Writing section, `cv.md` as the single source with the `/cv` printable page, the Supervisor post, `SkeletonImage` placeholders.
- [x] 3. 2026-06-24 to 2026-07-06 UI redo: scroll-driven home (#2), tech hygiene with route code-splitting and SEO meta (#3).
- [x] 4. 2026-08-05 to 2026-08-10 editorial portfolio V2: product proof carousels, compact stories for earlier work, Shift hero video.
- [x] 5. 2026-08-27 to 2026-08-31 move to Cloudflare Pages at amitkap.com (#5), SEO prerender (#6), copy refresh (#7), agent-readable site (#8), Shift video update (#9), Shift image lightbox.
- [x] 6. 2026-09-06 to 2026-10-01 About and CV copy: freelance availability in the closing CTA, a product management CV, new LinkedIn URL.
- [x] 7. 2026-10-04 analytics and SEO cleanup: Umami and contact click events, no trailing-slash redirects, `noindex` on `pages.dev`, Cloudflare Web Analytics and www redirect.
- [x] 8. 2026-10-13 Glaze component library: custom `personal-website` theme, Glaze buttons, toggle and dialog (#11), CV update (#10).
- [x] 9. 2026-10-14 dark founder redesign of Home: foundation (dark only, Inter Variable, `DotWaves`, header and footer), then Home matched to Paper.
- [x] 10. 2026-10-18 to 2026-10-22 polish: new UI tree (#12), Supervisor case study linked above the Shift video, mobile alignment (#13), work-with-me motion (#14), home featured polish (#15), more polish (#16), motion review (#17, #18).
- [x] 11. 2026-10-27 Google Search Console: Domain property verified, sitemap submitted.
- [x] 12. 2026-11-03 to 2026-11-10 Shift: prototypes (#19), aligned work pages (#20), new 40s film, assessments flow and deck (#21 to #25).
- [x] 13. 2026-11-19 Home versions (#26, `anti-slop-home-versions`).
- [x] 14. 2026-11-24 deploy prep and post-deploy (#28, #29).
- [x] 15. 2026-11-25 home polish: load-in sequence and pill hover (#31), minor fixes (#30). `concept.md` also lists collapsible sections and full-width case-study banners for this date.
- [x] 16. 2026-11-29 use-case structure (#32) and llms home copy (#33).

## Delivery

Deploy:

1. Cloudflare Pages builds `npm run build` and serves `dist`. Pushing to `main` deploys.
2. The build is configured in the Cloudflare dashboard, not in a workflow file.
3. `public/_redirects` keeps only the legacy `/writing` redirect. `public/_headers` marks `*.pages.dev` as `noindex`.

Settings made outside the repo (full notes in `changelog.md`):

1. Cloudflare Web Analytics: automatic injection on, EU visitors included. It provides Core Web Vitals.
2. Cloudflare redirect rule "Redirect www to root": `https://www.*` to `https://${1}`, 301, query string kept. www is a Pages custom domain.
3. Umami Cloud: the script is in `index.html`, limited to `amitkap.com` with `data-domains`. It is cookieless.
4. Google Search Console: `amitkap.com` is a Domain property, verified by a `google-site-verification` TXT record on the root. Keep it.
5. Sitemap submitted as `https://amitkap.com/sitemap.xml` (12 pages discovered on 2026-10-27).
6. AI Crawl Control (Cloudflare, AI) shows which AI crawlers fetch the site and `llms.txt`.

Running costs are not stated in the sources.

## Review

Live at amitkap.com since 2026-08-27. Version set to 1.0 on 2026-12-03.

1. What shipped: the milestones above.
2. Actual use: OPEN for Amit.
