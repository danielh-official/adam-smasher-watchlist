# Adam Smasher's Watchlist — v1 plan

## Summary

Build a small, static fan site presented as a leaked Arasaka-style personal media
database: Adam Smasher's meticulously maintained anime watchlist. Its joke is the
deadpan collision of militaristic UI language with both violent cyberpunk anime and
unexpected comfort shows.

Launch one curated Smasher watchlist, not a general platform. No accounts, database,
admin screen, or runtime API are needed.

## Goals

- Make the premise clear in the first screen: Smasher has an absurdly serious anime
  catalog.
- Let visitors browse four editorial categories and open an entry for Smasher's
  fictional rating and notes.
- Keep all curated material editable in the repository and deployable as static files.
- Make the site work with keyboard navigation, narrow screens, and reduced motion.

## Non-goals

- User accounts, submissions, comments, saved lists, or a persistent backend.
- A multi-character watchlist platform; that is a later product decision.
- Live seasonal-data synchronization or an automated metadata-refresh workflow.
- Recreating Cyberpunk 2077 assets, interface art, or other protected presentation
  wholesale.

## Audience and tone

The audience is Cyberpunk/anime fans arriving from a shared link. The voice is terse,
official, and deadpan rather than parody-heavy: labels such as `PERSONAL MEDIA RECORD
// 0042`, access classifications, clinical viewing stats, and restrained fictional
reviews.

The site must identify itself as an unofficial fan project. Ratings and commentary are
fictional and not Cyberpunk canon.

## v1 content

Seed four sections with the supplied catalog:

- **Full Borg Approved:** Genocyber, Cyber City Oedo 808, Ghost in the Shell,
  Bubblegum Crisis, Armored Trooper Votoms, Violence Jack, Battle Angel, Hellsing
  Ultimate, Redline.
- **Classified Guilty Pleasures:** K-On!, Lucky Star, Bocchi the Rock!, My Little
  Sister Can't Be This Cute, Nichijou, Sailor Moon, Girls und Panzer, Azumanga Daioh,
  My Dress-Up Darling.
- **Mainstream Consumption:** Chainsaw Man, Jujutsu Kaisen, Demon Slayer, Solo
  Leveling, Frieren: Beyond Journey's End, Dandadan, One Piece, Spy x Family, The
  Apothecary Diaries.
- **Currently Monitoring:** Black Clover Season 2, Steel Ball Run: JoJo's Bizarre
  Adventure, Blue Box Season 2, Ranma ½ Season 3, Tokyo Revengers: War of the Three
  Titans Arc.

Treat the seasonal list as editorial copy, not a promise of live accuracy. Confirm the
titles and season at the release date before publishing.

Each record contains only the information the UI needs:

```ts
{
  slug: "bocchi-the-rock",
  title: "Bocchi the Rock!",
  year: 2022,
  episodes: 12,
  category: "classified-guilty-pleasures",
  status: "completed",
  rating: 10,
  combatEffectiveness: 0,
  entertainmentValue: 100,
  rewatchProbability: 100,
  rewatchCount: 7,
  favorite: true,
  classified: true,
  review: "The pink one requires extensive psychological maintenance. Exceptional performance nonetheless.",
  tags: ["guilty-pleasure"]
}
```

The category is a fixed editorial value, not a polymorphic relationship. Records may
optionally include a verified external metadata identifier later, but v1 must still
build if that API is unavailable.

## Experience requirements

### Home/catalog

- Header establishes the archive/terminal fiction and links to a short disclaimer.
- A compact fictional profile strip shows aggregate stats (for example: records,
  classified files, rewatch total) calculated from local records.
- Category sections render responsive anime cards with cover art, title, score,
  status, and classification/favorite markers.
- Visitors can filter locally by category, status, and tags, and search by title.
- The empty filter state explains that no records match and provides one action to
  clear filters.

### Record detail

- A selected record shows title/year/episode count, status, Smasher score, three
  fictional percentage metrics, review, tags, and access classification.
- `Bocchi the Rock!` is the prominent 10/10 wholesome favorite.
- Cover art has descriptive alt text; art is decorative only when adjacent text
  already identifies the title.

### Visual system

- Use a black, charcoal, muted-gray, and restrained red palette with high text
  contrast. Avoid relying on red alone to communicate state.
- Use grid lines, compact data labels, and a mono display face where available; keep
  normal body copy readable.
- Keep animation optional and respect `prefers-reduced-motion`.
- Design responsively from a single-column mobile view upward; no horizontal scrolling
  at normal phone widths.

## Technical approach

- **Framework:** Astro, using local content collections (or typed local data) for the
  curated watchlist.
- **Styling:** the smallest styling system Astro ships with or the repository already
  uses. Do not add Tailwind solely for this site.
- **Search/filtering:** small client-side TypeScript operating on already-rendered
  local records; no hosted search service.
- **Metadata:** manually curate v1 title/year/episodes/art credits. Jikan may be used
  later as an optional build-time enrichment source, with checked-in fallback data and
  no browser requests to it.
- **Deployment:** Vercel static deployment after the local MVP is approved. No
  deployment configuration is needed while the site is localhost-only.

Artwork is the main rights risk. Prefer linked/credited official art or art sources
whose reuse terms permit it; retain source/attribution in the content record where
required. Do not scrape or hotlink arbitrary images. Add a visible fan-project and
trademark disclaimer before launch.

## Hosting and cost decision

The initial deployment target is Vercel. Localhost remains the only active environment
until the MVP is approved. The static site can use Vercel's free tier while it remains a
personal fan project, with no cold starts; check current free-tier limits before making
it public. There is no revenue plan for v1 because it has no paid infrastructure. If it
grows beyond a hobby catalog, decide on a clearly labelled support link, affiliate links
where appropriate, or a separate paid product before adding paid services.

## Delivery phases

1. **Foundation:** scaffold Astro, add the local schema and all supplied records, and
   render the catalog with typography-only records; do not use cover art in v1.
2. **Identity:** apply the terminal visual system, calculated profile stats,
   classifications, disclaimer, and responsive/accessibility pass.
3. **Discovery:** add URL-addressable client-side search and filters, empty state, and
   basic metadata/preview image.
4. **Release:** verify seasonal titles, then deploy to Vercel when localhost approval
   is complete.

## Verification and acceptance criteria

- A production build succeeds without a network connection after dependencies are
  installed.
- Every supplied title appears once in its intended category and each detail page has
  title, score, status, review, and accessible heading structure.
- Search and every filter can be used with a keyboard, update the displayed records,
  and expose a clear no-results state.
- Layout remains usable at phone width and with reduced motion enabled.
- The deployed page contains the unofficial-fan-project/trademark disclaimer.