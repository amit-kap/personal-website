# Changelog

## Unreleased
- **T5** `bug` Retired links with a slash return 404: the retired pages redirect with and without a trailing slash.
- **T4** `bug` Contact clicks are not tracked: every contact link on Home and the CV sends its Umami event again, guarded by a test.

## 1.0 (2026-12-03)
- **T1** `chore` Set up the project: done before the move to this layout, with React and Vite and `npm run lint && npm test && npm run build` as the check.
