## Inbox

- **T7** `chore` `medium` **Upgrade Glaze to 0.9.0 or drop it**

  (from Glaze) 0.9.0 is out. The site asks for `^0.3.0` but has imported nothing from Glaze since its 2026-11-19 rebuild, so drop the dependency unless it will use Glaze again; `AGENTS.md` and `docs/prd.md` still describe a Glaze theme.

  Done when: `package.json` lists `@amit-kap/glaze` 0.9.0 or no longer lists it, `AGENTS.md` and `docs/prd.md` match, and `Verify:` passes.

- **T10** `bug` `low` **Agent view scrolls sideways on phones**

  At 390px wide `/agent` is 487px wider than the screen, so the page scrolls sideways. It is still 156px too wide at 721px.

  Done when: `/agent` has no sideways scroll at 390 and 721px wide.

- **T11** `bug` `low` **Headline glow widens Home on phones**

  At 390px wide, each time the headline word changes, the glow behind its cursor runs past the right edge. For about half a second Home is 15 to 84px too wide, and the end of the footer clock goes off the screen. The glow came with f879cf9 (2026-11-23).

  Done when: at 320, 390 and 481px wide, Home never gets wider than the screen while the words change.

---

## Open items

- **T12** `feat` `medium` **Open case study images full screen**

  The screenshots in the case studies are too small to read in the column. Clicking one opens it in the full-screen viewer that the work pages already use, in all three case studies.

  Done when: every article image in the three case studies opens full screen by click and by keyboard, and closes with the X, Esc or a click outside it.

- **T2** `feat` `medium` **Weekly data-backed site suggestion job**

  (was A1) Once there are a few weeks of Umami and Search Console data (from mid-November 2026), add a scheduled GitHub Actions job that reads both. It opens one data-backed suggestion as a GitHub issue.

  Done when: the scheduled job runs and opens one GitHub issue with a suggestion based on Umami and Search Console data.

---

## Needs input

---

## Parked

---
