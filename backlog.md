## Inbox

- **T7** `chore` `medium` **Upgrade Glaze to 0.9.0 or drop it**

  (from Glaze) 0.9.0 is out. The site asks for `^0.3.0` but has imported nothing from Glaze since its 2026-11-19 rebuild, so drop the dependency unless it will use Glaze again; `AGENTS.md` and `docs/prd.md` still describe a Glaze theme.

  Done when: `package.json` lists `@amit-kap/glaze` 0.9.0 or no longer lists it, `AGENTS.md` and `docs/prd.md` match, and `Verify:` passes.

- **T9** `bug` `low` **Footer clock cut off on phones**

  At 390px wide the footer is 27px wider than the screen, so the end of "Tel Aviv · 19:42 GMT+2" is cut off on every page. At 481px it is 12px too wide. It was there before the version was added.

  Done when: at 320, 390 and 481px wide the whole footer fits on the screen on Home and `/cv`.

- **T10** `bug` `low` **Agent view scrolls sideways on phones**

  At 390px wide `/agent` is 487px wider than the screen, so the page scrolls sideways. It is still 156px too wide at 721px.

  Done when: `/agent` has no sideways scroll at 390 and 721px wide.

---

## Open items

- **T2** `feat` `medium` **Weekly data-backed site suggestion job**

  (was A1) Once there are a few weeks of Umami and Search Console data (from mid-November 2026), add a scheduled GitHub Actions job that reads both. It opens one data-backed suggestion as a GitHub issue.

  Done when: the scheduled job runs and opens one GitHub issue with a suggestion based on Umami and Search Console data.

---

## Needs input

---

## Parked

---
