# Decisions

One line each, newest last.

- TypeScript is pinned to 6.x because `@astrojs/check` does not support 7 yet.
- A lesson shows one step at a time, with a ruler to move between steps, so the theory does not spoil the first try. Without JavaScript all steps show.
- `situation` and `case.story` live in the front matter and the MDX body holds only the theory. That lets the schema and word counts check every part.
- `practice` is a list, because some lessons need two exercises (for example Score and Sort in 5.4).
- Flawed screens are HTML strings in the lesson data without real controls. The schema rejects links, buttons and inputs, so a flaw cannot trap the keyboard.
- All pages were built before Module 2 instead of in Phase 2, so navigation never points to a missing page.
- YouTube video lengths come from YouTube search results, titles and channels from oEmbed.
- Browser checks run with a small static server that copies GitHub Pages behavior (base path and 404 page).
