# Adam Smasher's Watchlist — current MVP

## Purpose

A small, static fan project that presents Adam Smasher's fictional anime watchlist.
The joke comes from treating an improbable viewer with complete visual seriousness.

## Current experience

The page has three regions:

- A terminal-style archive header.
- A responsive grid of anime titles. This is the only content inside `<main>`.
- An unofficial-fan-project disclaimer in the footer.

The grid draws from the `watchlist` content collection (one Markdown file per title). It currently includes the four
editorial categories in the data model—Decent, Certified Smashers,
Mainstream Consumption, and Monitoring—and the rendered MVP groups
titles under category headings. It does not display ratings, summaries, filters, or
record-detail pages.

## Implemented stack

- **Astro** static site.
- **Tailwind CSS v4** for base tooling and utilities.
- **Classless custom CSS** for the visual system: semantic elements and attributes only,
  with no custom class selectors.
- **Local Markdown data** in `src/content/watchlist/` (frontmatter fields, review as the body); no API, database, auth, or
  runtime fetches.
- **Local development:** `npm run dev`.
- **Verification:** `npm run build` produces a static build successfully.

## Visual direction

The UI is a high-contrast cyberpunk terminal treatment inspired by the reference site:
near-black ground, a subtle cyan technical grid, yellow structural marks, cyan hover
states, and red warning accents. Cards use clipped corners and constrained motion.
No cover art, copied assets, or external typefaces are used.

## Deliberately out of scope

- Cover art, artwork attribution, or external anime metadata.
- Search, filtering, ratings, reviews, fictional viewing statistics, and detail views.
- User accounts, submissions, comments, backend services, and scheduled refreshes.
- Additional fictional characters or a multi-watchlist platform.
- Deployment configuration while the project remains localhost-only.

## Next decision

Approve the local visual/content direction before connecting the static Astro project to
Vercel. Vercel is the intended host; its free tier is suitable while this remains a
personal fan project, subject to its current limits. There is no paid infrastructure or
revenue model in scope for this MVP.

## Release checks

- `npm run build` passes.
- Every local watchlist title appears once in the responsive grid.
- Main contains only the title grid; header and footer remain outside it.
- Keyboard focus remains visible and nonessential transitions respect reduced-motion
  preferences.
- The public version retains the unofficial fan-project/trademark disclaimer.
