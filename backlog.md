## Inbox

---

## Open items

- **T4** `bug` **Contact clicks are not tracked**

  The 2026-11-19 rebuild dropped the Umami events from the contact links on Home and the CV, so no contact click has been counted since.

  Done when: a test proves that every contact link on Home and the CV carries its event.

- **T5** `bug` **Retired links with a slash return 404**

  Google still visits `/about/`, `/work/onyxia-cyber/` and `/work/semperis/`, and the redirects only cover the versions without a trailing slash.

  Done when: the retired links redirect on amitkap.com with and without the slash.

- **T2** `feat` **Weekly data-backed site suggestion job**

  (was A1) Once there are a few weeks of Umami and Search Console data (from mid-November 2026), add a scheduled GitHub Actions job that reads both. It opens one data-backed suggestion as a GitHub issue.

  Done when: the scheduled job runs and opens one GitHub issue with a suggestion based on Umami and Search Console data.

- **T3** `feat` **Show version and build number in footer**

  (was S1) Show "v1.0 (build N)" in the footer. The build number is the count of commits on `main`, computed at build time.

  Done when: the built footer shows the version from `concept.md` and the build from `git rev-list --count main`.

---

## Needs input

---

## Parked

---
