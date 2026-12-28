## Inbox

- **T7** `chore` `low` **Upgrade Glaze to 0.9.0 or drop it**

  (from Glaze) 0.9.0 is out. The site asks for `^0.3.0` but has imported nothing from Glaze since its 2026-11-19 rebuild, so drop the dependency unless it will use Glaze again; `AGENTS.md` and `docs/prd.md` still describe a Glaze theme.

  Done when: `package.json` lists `@amit-kap/glaze` 0.9.0 or no longer lists it, `AGENTS.md` and `docs/prd.md` match, and `Verify:` passes.

---

## Open items

- **T2** `feat` `medium` **Weekly data-backed site suggestion job**

  (was A1) Once there are a few weeks of Umami and Search Console data (from mid-November 2026), add a scheduled GitHub Actions job that reads both. It opens one data-backed suggestion as a GitHub issue.

  Done when: the scheduled job runs and opens one GitHub issue with a suggestion based on Umami and Search Console data.

- **T3** `feat` `low` **Show version and build number in footer**

  (was S1) Show "v1.0 (build N)" in the footer. The build number is the count of commits on `main`, computed at build time.

  Done when: the built footer shows the version from `concept.md` and the build from `git rev-list --count main`.

---

## Needs input

---

## Parked

---
