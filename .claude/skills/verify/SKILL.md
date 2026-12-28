---
name: verify
description: Check a finished change on the real pages, in a hidden browser. Use before committing a change to what the site does or shows.
---

# Verify a change in Personal website

Use a hidden browser. Never use `--headed`.

1. Start `npx vite --port 5199 --strictPort`.
2. With `agent-browser --session verify-site`, open each page the change touches and do what the item's `Done when:` says.
3. Take screenshots outside the project at 1440 and 390 wide, in light and dark, and look at them. Check `errors`, and that nothing scrolls sideways.
4. Close the session and stop the server you started.

Try one thing near the change that could have broken. Then report pass or fail, with what you did and what you saw.

Judge only this change. It does not replace `Verify:`.
