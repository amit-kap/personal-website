---
name: Personal website
status: develop
kind: product
phase: iterate
version: 1.0
open: 2
track: personal
platform: web
interest: My product design portfolio: security-product work, case studies, writing and CV
next: A1 weekly site-suggestion job (Umami and Search Console data are in since mid-November)
repo: https://github.com/amit-kap/personal-website
source: Amit's own site
updated: 2026-12-03
---

# Personal website

> For people hiring or working with me: my product design portfolio at amitkap.com, with case studies, writing and my CV.

## About

A React and Vite portfolio of my security-product work. Content lives in markdown: the CV in `src/content/cv.md`, product stories in `src/content/experience/`, articles in `src/content/writing/`.

The UI uses my Glaze library. The build prerenders every page, and writes a sitemap and an `llms` file.

## Vision

AMIT SAYS (2026-11-29, auto-filled from the README, approved):

1. **Who uses it:** recruiters, hiring managers and collaborators looking at my work.
2. **What they do in it:** read case studies of products I designed, read my writing, and download my CV.
3. **What makes it special:** it is designed and built by me end to end, so the site itself shows my design and frontend craft.

## Status

1. Live at https://amitkap.com on Cloudflare Pages. Pushing to `main` deploys.
2. Analytics: Umami Cloud for visits and contact clicks, Cloudflare Web Analytics for Core Web Vitals.
3. Latest work (2026-11-25): home load-in sequence, collapsible sections, full-width case-study banners.

## Decisions

1. 2026-11-29: concept.md added; status develop, since the site is live and still being worked on.
2. 2026-12-03: Moved to the Projects develop flow: product, iterate phase, version 1.0 (live since 2026-08-27). Added `prd.md`, `plan.md` (build record, frozen), `decisions.md`, `backlog.md`, `AGENTS.md` and `CLAUDE.md`; `CHANGELOG.md` became `changelog.md`, with November filled in.
