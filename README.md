# Product Design Lab

A free, hands-on course in product design. It has 61 lessons in 13 modules and covers all 118 topics of the product design roadmap on roadmap.sh.

**Open it: https://domanskey.github.io/product-design-lab/**

Each lesson takes about 30 to 45 minutes and has six steps: a situation, a first try, short theory, a real case with sources, practice with feedback, and a piece of your own project. Over the course, the project becomes a case study for your portfolio. Finished lessons add review cards that return after 1, 3, 7, 16, 35 and 90 days.

Progress and answers stay in your browser. Nothing is sent anywhere, so save a backup file in Settings now and then.

## Run it on your computer

You need Node.js 22.23.4 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:4321/product-design-lab/.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site and reloads when you change something |
| `npm run build` | Builds the site into `dist/` |
| `npm run verify` | Types, unit tests, build, coverage, content rules, links inside the site, browser and accessibility checks |
| `npm run verify:links` | Checks every video, article and case source on the web |
| `npm run journey` | Works through one lesson per module on the live site, then a review, a backup and the portfolio export. For every lesson on your computer, run `npm run preview` and then `npm run journey -- http://localhost:4321/product-design-lab all` |

The browser checks need Chromium once: `npx playwright install chromium`.

Every push to `main` publishes the site through GitHub Actions.

## Add a lesson

1. Add the lesson to its module in `src/data/curriculum.ts`. This file is the single source for modules, lessons and topics.
2. Create `src/content/lessons/<module>-<lesson>-<slug>.mdx`. Copy an existing lesson as a starting point. The front matter holds the situation, exercises, case, project step, videos and review cards. The text below it is the theory.
3. Choose exercises from `src/practice/`. `src/lib/schemas.ts` says which data each one needs, and the build stops with a clear message if something is missing.
4. If the number of lessons or topics changes, update the expected totals in `scripts/verify.mjs`.
5. Run `npm run verify` and `npm run verify:links`, then push.

Rules for content: real cases need a source that was opened and supports the claim. Invented people, companies and numbers are labeled "Fictional practice data". `DESIGN.md` describes the visual design, `DECISIONS.md` explains why things are the way they are.

## Credit

The list of topics follows the [product design roadmap on roadmap.sh](https://roadmap.sh/product-design). Only topic names and links are used. All lesson text, exercises and graphics here are original. This project is not affiliated with roadmap.sh.

Videos belong to their creators and are embedded from YouTube. They load only when you press play.
