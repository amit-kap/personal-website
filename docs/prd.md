# Personal website: product brief

What amitkap.com is and how it must behave. Kept current: a change in behaviour updates this file in the same PR.

## User and problem

The site is for people who hire or work with Amit: recruiters, hiring managers, collaborators and startup founders.

They need to see quickly how he designs security products, read the case studies behind it, and reach him. The site is designed and built by Amit end to end, so it also shows his design and frontend craft.

Since the 2026-10-14 redesign the Home page speaks to startup founders and sells senior product design, instead of reading as a CV.

## First-version outcome

A visitor can see Amit's security-product work, read the case studies and his CV, and contact him.

## Main flow

1. The visitor lands on Home and reads the hero, the featured Shift block and Recent Work.
2. They open a work page or a case study.
3. They open the CV at `/cv`, or download it.
4. They contact Amit by email or LinkedIn.

## Included

What the site does now, from the newest sources.

Public routes (`scripts/site-routes.mjs`):

- `/` Home.
- `/cv` the CV, printable. `npm run cv:pdf` builds a PDF of it.
- `/agent` a text-first, machine-readable view of the portfolio and case studies.
- `/work/shift`, `/work/veriti`, `/work/checkpoint`: one work page per company, from `src/content/experience/<slug>/work.md`. Other companies (Onyxia, Semperis) appear on the CV only.
- `/case-studies/<slug>`: one page per article in `src/content/writing/<slug>/index.md` that has `work` and `excerpt` in its front matter.

Home (spec: `docs/redesign/home-spec.md`, matches the Paper design one to one):

- Header with a live Tel Aviv clock and LinkedIn and CV pill links. Nav: Work, About.
- Hero: availability pill, "Senior Product Designer", subtitle, no button.
- Featured Shift block: muted autoplay loop, poster `featured-shift.webp`.
- Recent Work: four logo-only tiles (Onyxia, Veriti, Semperis, Check Point).
- The Problem as four bordered cards.
- Proposed Solution: Diagnose, Plan, Build, ending in the founders statement.
- Footer: headline, "Let's talk" pill, icon-only LinkedIn and CV buttons, copyright and clock.
- Every page's footer shows the version and build number next to the copyright, as "v1.0 (build 148)": the version from `concept.md` and the count of commits on `main`, read at build time (2026-12-28). On phones it sits under the copyright. The time sits under the city there too, and below 375px the two switches move to a second row, so the footer always fits (2026-12-29).
- Load-in sequence and pill hover (2026-11-25).
- About, Latest case study and Side projects are collapsible sections, all open by default (2026-12-23).
- Copy comes from `src/content/home.json`.

Case studies and work:

- Shift material: hero film (new 40s film, 2026-11-05), prototypes and deck work. `npm run deck:shift` runs `scripts/build-shift-embed.mjs`.
- Live Shift app in the case studies (2026-11-29): the Supervisor case study ends with the live Shift app opened on Assessments, and an Assessment Center fleet dashboard runs inside it.
- Full-screen image viewer, a native `<dialog>` (`src/pages/useViewer.tsx`): on the work pages' screens, and on every article image in the case studies (2026-12-30). The X, Esc or a click outside the image closes it.
- The Supervisor case study.

Agents and search:

- `llms` file generated at build from the content, including `src/content/home.json`.
- Static HTML per route with complete metadata (title, description, type, canonical URL) and the page's full content, so crawlers that don't run JavaScript read the whole page. For example `/cv` is `cv.html`.
- A real 404 page for unknown paths.
- `sitemap.xml`, generated at build and submitted to Google Search Console.

Look and feel:

- Light and dark follow the browser's setting, live (since 2026-11-25). Glaze theme `personal-website`; Inter Variable with the `opsz` axis.
- Live `DotWaves` canvas background.

Analytics:

- Umami Cloud counts visits and contact-link clicks (`contact-email`, `contact-whatsapp`, `contact-linkedin`, `contact-x`, `contact-github`, `download-cv`), each with a `location`: `home-closing`, `home-pill`, `home` or `cv`.
- Cloudflare Web Analytics adds Core Web Vitals.

## Excluded

- A blog. `/blog` is hidden and redirects home; `public/_redirects` keeps only the legacy `/writing` redirect.
- A theme toggle: the site follows the browser's light or dark setting.
- A cookie or consent banner. Umami is cookieless, so none is needed.
- On Home: the parallax hero, project cards, Skillset, the Blog teaser, the "Building a security product?" CTA, and the "Agent view" footer link. `/agent` itself stays.
- Work pages for Onyxia and Semperis.
- Counting local dev and preview builds in analytics.

## Later

See `backlog.md`.

## Acceptance criteria

1. `npm run lint`, `npm test` and `npm run build` pass.
2. Every route from `scripts/site-routes.mjs` gets a static HTML file at `<route>.html` with complete metadata and its page content in `#root`, which hydrates without mismatch warnings. No route returns a trailing-slash redirect.
3. An unknown path returns a real 404 with the "Page not found" metadata, marked `noIndex`.
4. `*.pages.dev` hostnames send `X-Robots-Tag: noindex` (`public/_headers`). `amitkap.com` does not.
5. `sitemap.xml` lists the public routes and is served at `https://amitkap.com/sitemap.xml`.
6. Every colour is a token. Values with no Glaze role are site inks (`bright`, `ink-soft`, `dim`, `copy-border`). The generated theme CSS is never edited by hand.
7. Home matches the Paper design at 1440px and wider. Below that it only shrinks and stacks, with 16px gutters and no horizontal scroll at 390px.
8. Reduced motion is honoured: the `DotWaves` background respects it, and the Shift block shows its still poster.
9. Tiles and icon-only buttons have accessible names.
10. Every contact link carries its `data-umami-event` attribute, checked by `src/pages/contactLinks.test.tsx`. The Umami script counts only `amitkap.com`.
11. The CV and workplace metadata come from `src/content/cv.md`. Only assets referenced in the manifests in `src/lib/content.ts` ship in the build.
12. Empty and error states: a work page or case study without its `blurb` or `excerpt` (and title) gets no route.

## Success test

Does the site bring Amit the conversations and opportunities he wants? There are no numbers yet; Umami and Search Console data are the evidence to judge it by.

## Open

1. OPEN: Does `/about` still exist? `README.md`, the old changelog and the Home spec use it, but `scripts/site-routes.mjs` does not list it.
2. OPEN: Recent Work shows Onyxia and Semperis tiles, but only Shift, Veriti and Check Point have work pages. Where do those two tiles link?
3. OPEN: Home sections are taken from the 2026-10-14 spec. Later changes (#26 `anti-slop-home-versions`, #31, collapsible sections) are not described in the sources. Is the list under Included still right?
