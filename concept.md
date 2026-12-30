---
name: Personal website
version: 1.1.1
repo: https://github.com/amit-kap/personal-website
---

# Personal website

> For people hiring or working with me: my product design portfolio at amitkap.com, with case studies, writing and my CV.

## Vision
1. **Who uses it:** recruiters, hiring managers and collaborators looking at my work.
2. **What they do in it:** read case studies of products I designed, read my writing, and download my CV.
3. **What makes it special:** it is designed and built by me end to end, so the site itself shows my design and frontend craft.

## First version
Goal: A visitor can see Amit's security-product work, read the case studies and his CV, and contact him.
1. Home: the hero, the featured Shift block and Recent Work.
2. Work pages: one page per company, from `src/content/experience/<slug>/work.md`.
3. Case studies: one page per article in `src/content/writing/<slug>/index.md`.
4. CV: the CV at `/cv`, printable and downloadable.
5. Contact: a visitor reaches Amit by email or LinkedIn.
6. Agents and search: an `llms` file, a sitemap, and static HTML with metadata for every route.
