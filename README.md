# Limbo

Personal blog built with [Astro](https://astro.build/), deployed to GitHub Pages at [aleixripoll.github.io/limbo](https://aleixripoll.github.io/limbo/).

## Stack

- **Astro** 7 (content collections, MDX, View Transitions)
- **Tailwind CSS** 4 with PostCSS for styles
- **React** 19 for Disqus and icons
- **TypeScript** 7.1 compiler, with the TypeScript 6 API for Astro's checker

## Requirements

- Node.js 24 or newer (see `engines.node` in `package.json`)
- GitHub Actions builds with Node.js 26.

TypeScript uses two npm aliases: `@typescript/native` supplies the latest `tsc`
compiler; `typescript` resolves to `@typescript/typescript6` for tools such as
`astro check` that still require the TypeScript 6 API.
The tsconfig explicitly preserves Astro's strict compiler settings without
external config inheritance, avoiding IDE dependency-file resolution errors.
Obsolete synthetic-default-import configuration is omitted.

## Scripts

| Command        | Description                          |
| -------------- | ------------------------------------ |
| `npm install`  | Install dependencies                 |
| `npm run dev`  | Local dev server with hot reload     |
| `npm run build`| Typecheck (`astro check`) + production build to `dist/` |
| `npm run sync` | Regenerate Astro content types       |
| `npm run format` | Format with Prettier               |

## Configuration

| File | Purpose |
| ---- | ------- |
| [`src/config/config.json`](src/config/config.json) | Site URL, `base_path` (e.g. `/limbo/` for GitHub Pages), title, logo, metadata |
| [`src/config/theme.json`](src/config/theme.json) | Colors and typography tokens (wired into Tailwind) |
| [`src/config/menu.json`](src/config/menu.json) | Header and footer navigation |
| [`src/config/social.json`](src/config/social.json) | Social links for the footer |

`astro.config.mjs` reads `base_url` and `base_path` from `config.json` for `site` and `base`. Change those when moving hosts or switching between root and subdirectory deploys.

## Content

Collections are defined in [`src/content/config.ts`](src/content/config.ts).

- **Posts** — `src/content/posts/<year>/<slug>/index.md` (or `.mdx`). Frontmatter includes `title`, `date`, `categories`, `tags`, `authors`, optional `image`, `draft`, etc.
- **Authors** — `src/content/authors/<slug>/index.md`
- **Static pages** — `src/content/pages/` (e.g. contact, 404)

Book cover images across all years are copied locally from matching ReaderPerson
posts. Replaced stock-photo credits are removed; article content and old assets
are retained. Posts without a matching ReaderPerson entry, including
*El darse cuenta*, retain their existing images.

All post listings, search results and related posts use a ReaderPerson-style
cover grid: two columns on mobile, increasing to six on wide desktop screens.
Titles and descriptions remain visible below each cover on all screen sizes.
Card titles turn yellow on hover, while pressed, or on keyboard focus.
All covers use uniform 2:3 proportions, including landscape artwork. Text below
each cover can vary in height.
UI text uses ReaderHood's Barlow font with lighter headings and compact grid
captions; article text retains Source Serif 4.
Dark mode uses ReaderPerson's background (`#1b2434`) and filter-field color
(`#141d2b`). Portrait and square book covers are limited to 220px wide and the
smaller of 35vh or 320px tall inside posts. Landscape covers use the larger artwork
layout regardless of category; the cover grid is unchanged. Covers remain
uncropped and cover zoom remains available.
Post titles, descriptions and metadata align left on desktop and remain centered
on mobile; article content alignment is unchanged.
Mobile posts leave a 48px gap between the heading metadata and article content.
Book content starts with ReaderHood's subtle opening quotation mark, aligned
with the first paragraph. Single-post covers retain their natural proportions;
landscape titles sit directly below the image.
Quotation-related posts mentioning "citas", "cites", "frases" or "aforismos" in
their title or description are categorized as `Cites` instead of literature;
other categories are preserved. They do not show the opening quotation mark.
Year and language filters use ReaderPerson-style labeled, rounded controls.
The inline text filter matches titles and descriptions across the full listing,
ignoring case and accents. It works within year, language, category and tag
listings. Clearing it restores the current page; active searches hide pagination.
On mobile, the text filter occupies a full row above the compact year selector,
language selector and reset icon.
Search queries use `?q=` and remain active when changing year or language.
Year and language remain enabled together and can be combined with the text
filter. Changing or clearing one filter preserves the others.
Query filters are applied before the listing is shown, avoiding unfiltered-card
flashes during navigation.
The reset icon clears all three filters and returns to the first page. On category
and tag listings, it clears the text filter while keeping the current listing.
The standalone `/search` route is removed; search uses the inline listing filter.
The header stays visible while scrolling, with an opaque background in both themes.
Mobile navigation shows direct Authors and Categories icons instead of a burger
menu. Categories opens on tap and closes on selection, outside tap or Escape;
desktop retains its text labels.
Tags are hidden on posts and removed from header navigation; stored tag metadata
and existing tag URLs are retained.
Footer social icons are hidden; their configuration is retained.

Markdown uses **remark-toc** with heading `Taula de continguts` (see `astro.config.mjs`). Default locale for i18n is Catalan (`ca`), with `es` and `en` also listed in config.

## Deployment

- **GitHub Pages**: `base_path` in `config.json` must match the repository path (e.g. `/limbo/`).
- **Netlify**: [`netlify.toml`](netlify.toml) publishes `dist/`. If you use npm and `package-lock.json`, set the build command to `npm run build` in the Netlify UI (or align `netlify.toml`) so it matches your package manager.

## License

MIT (see [`package.json`](package.json) `license` field).
