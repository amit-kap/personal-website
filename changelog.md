# Changelog

## Unreleased

## 1.2.0 (2026-12-30)
- **T12** `feat` Open case study images full screen: every article image in the three case studies opens in the full-screen viewer, by click or keyboard.

## 1.1.0 (2026-12-29)
- **T9** `bug` Footer clock cut off on phones: on phones the time sits under the city, and below 375px the switches get their own row, so the whole footer fits.
- **T3** `feat` Show version and build number in footer: every page's footer shows the version from `concept.md` and the count of commits on `main`, read at build time.
- **T8** `chore` Add the verify skill: An agent that finishes a change tries it on the real pages, on desktop and phone sizes, in a hidden browser, and looks at it before the commit.
- **T6** `ux` Home sections open by default: About, Latest case study and Side projects start expanded and can still be collapsed.
- **T5** `bug` Retired links with a slash return 404: the retired pages redirect with and without a trailing slash.
- **T4** `bug` Contact clicks are not tracked: every contact link on Home and the CV sends its Umami event again, guarded by a test.

## 1.0.0 (2026-12-03)
- **T1** `chore` Set up the project: done before the move to this layout, with React and Vite and `npm run lint && npm test && npm run build` as the check.
