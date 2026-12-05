# Verse by Verse with Daniel

A fast static site for daily, verse-by-verse Bible devotionals. Content is Markdown (or MDX). The build is plain HTML, CSS, and a little JavaScript, with no server and no database.

The site name, mission line, author, region, time zone, and default URL live in [`src/site.config.ts`](src/site.config.ts). Change the name there and it updates the header, titles, and feeds.

Scripture on the sample posts is from the Berean Standard Bible (BSB), which is in the public domain. The footer prints the BSB notice automatically.

## Requirements

- Node.js 22.23.4 or newer

## Local development

```bash
npm install
npm run dev
```

Open the URL Astro prints. `npm test` checks the “today / latest / up next” selection. `npm run build` writes the static site to `dist/`.

## Add a devotional

1. Create a new file in `src/content/devotionals/`. The filename is the URL slug. `poor-in-spirit.md` becomes `/devotionals/poor-in-spirit/`. Keep the slug stable once a reading is published.
2. Start the file with frontmatter. The body underneath is the verse-by-verse teaching. Use `##` headings for each verse. Do not put the prayer or the “for today” list in the body; those are frontmatter fields so the page can render them the same way every time.

```yaml
---
title: "Poor in Spirit"
date: "2027-01-05"          # YYYY-MM-DD, quoted
passage: "Matthew 5:3"
book: "Matthew"            # used by the book filter
series: "matthew-5"        # must match a file in src/content/series/
translation: "BSB"         # short label; full name and notice live in src/site.config.ts
themes:
  - "Beatitudes"
  - "Kingdom of Heaven"
description: "One or two sentences for the index, the RSS item, and search."
scripture:
  - verse: "3"
    text: "The verse text, kept to the passage you are teaching."
forToday:
  - "A concrete way to live the passage today."
prayer: "The closing prayer, as one paragraph."
sample: false              # true shows a Sample label. Omit it for a real post.
draft: false               # true hides the file from the site, RSS, and sitemap.
---
```

Required fields: `title`, `date`, `passage`, `series`, `translation`, `themes`, plus `book`, `description`, `scripture`, `forToday`, and `prayer` so the page can render. `sample` and `draft` are optional.

3. Quotes stay short. Cite the translation in `translation`. BSB may be quoted freely. If you switch a reading to a copyrighted translation such as the ESV, add that translation and its required copyright notice under `translations` in `src/site.config.ts`. The footer prints a notice for every translation actually used. Crossway’s ESV policy also limits how much of a book you may quote; read that policy before you rely on it for a daily archive.
4. Save the file. The dev server will pick it up. Previous and next links follow date order inside the same series.

The three Matthew 5 readings already in `src/content/devotionals/` are samples (`sample: true`). Replace those files when you publish your own.

## Add a series

Create `src/content/series/your-slug.md`. Devotionals point at that slug with `series`.

```yaml
---
title: "Matthew 5: The Sermon on the Mount"
description: "One sentence for the series index and search descriptions."
startLabel: "January 2027"
book: "Matthew"
order: 1
---

A short introduction. This becomes the series page.
```

## Rename the site

Edit `src/site.config.ts`:

- `name` is the site title.
- `mission` is the sentence under the title on the home page.
- `description` is the default summary for search engines.
- `author` is the byline. `region` appears in the footer.
- `newsletter.buttondownUsername` is the Buttondown slug. Leave it empty and the site shows a “not open yet” note instead of a subscribe form. Set it to the username in `https://buttondown.com/<username>` when the list is ready. The form posts to Buttondown’s embed endpoint. Point Buttondown’s after-subscribe redirect at `/thanks/`.
- `timezone` decides which calendar day counts as “today” (Tampa is `America/New_York`).
- `url` is the public site root, including the GitHub Pages project path and with no trailing slash. It defaults to `https://daniel-caballero-repo.github.io/daily-devotionals`. Set `SITE_URL` to override it.

Replace `public/og.png` if the share image should use a new name. `public/favicon.svg` is the tab icon.

## Deploy to GitHub Pages

The site is built for `https://daniel-caballero-repo.github.io/daily-devotionals`. `astro.config.ts` sets `site` to `https://daniel-caballero-repo.github.io` and `base` to `/daily-devotionals`. A push to `main` runs `.github/workflows/deploy.yml`, which publishes `dist/` with GitHub Actions. In the repository settings, Pages must use **GitHub Actions** as the source.

## Deploy to Vercel

The project is a static Astro site (`output: "static"`). It does not use a Vercel adapter or a `vercel.json`.

1. Import the project. Vercel’s Astro preset fills in the build: install with npm, run `npm run build`, publish `dist`. You do not need to add configuration.
2. Set `SITE_URL` to the public origin with no trailing slash. On GitHub Pages that value includes `/daily-devotionals`. Canonical URLs, Open Graph links, the sitemap, and the RSS feed use it. If you leave it unset, they use `url` in `src/site.config.ts`.
3. Deploy. The `base` path stays `/daily-devotionals` unless you change `astro.config.ts`.

“Today’s reading” is chosen in the visitor’s browser for the configured time zone, so the home page can show the right devotional even when the last build was on an earlier day. A rebuild still refreshes the HTML that search engines and no-JavaScript browsers see.

## Plain static hosting

```bash
npm install
npm run build
```

Upload the `dist/` folder to any static host, or preview it with:

```bash
npx serve dist
```

There is no server process. The email form on the home page and the devotionals index is a placeholder: it does not submit anywhere and does not store an address.

## What the build emits

- `/` home page, with the latest reading (or today’s, or the next one if the series has not started)
- `/devotionals/` searchable index, grouped by series, filterable by book and theme
- `/devotionals/[slug]/` the reading
- `/series/` and `/series/[slug]/`
- `/about/`
- `/rss.xml`
- `/sitemap-index.xml` and `/robots.txt`
