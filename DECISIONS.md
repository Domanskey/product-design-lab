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
- 3.2 uses a Pew Research Center survey case, because the Census pages could not be opened reliably.
- 7.1 uses Ars Technica and American Banker as sources for its case, because the court documents were not reachable.
- 13.3 uses Atlassian instead of Airbnb, because airbnb.design no longer answers and no opened source supported the details.
- 12.4 cites Bytepawn and Kohavi's encyclopedia entry for the Bing experiment, because the HBR page refuses automated reading.
- Lessons were written in one session without subagents, to keep one voice and one set of recurring people.
- Long dashes in imported video titles are replaced by a colon, to follow the house style.
- Decision exercises can show meters with their own maximum (5, 16 or 100). Before, values above 5 were cut off.
- `scripts/journey.mjs` replaces clicking by hand for the live check, so it can be repeated after every change.
- Settings and the step buttons stay inactive until their script has started, because a fast click was lost on the live site.
