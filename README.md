# Limbo

Personal blog built with [Astro](https://astro.build/), supporting deployments to
Vercel and GitHub Pages.

## Stack

- **Astro** 7 (content collections, MDX, View Transitions)
- **Tailwind CSS** 4 with PostCSS for styles
- **React** 19 for Disqus and icons
- **TypeScript** 7.1 compiler, with the TypeScript 6 API for Astro's checker
- **Node.js** 26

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

`astro.config.mjs` uses Vercel's production domain for `site`, falling back to the
deployment domain or `config.json`'s local development URL. `DEPLOY_SITE_URL` and
`DEPLOY_BASE_PATH` override the domain and base path for other hosts.

## Content

Collections are defined in [`src/content.config.ts`](src/content.config.ts).

- **Posts** — `src/content/posts/<year>/<slug>/index.md` (or `.mdx`). Frontmatter includes `title`, `date`, `categories`, `tags`, `authors`, optional `image`, `draft`, etc.
- **Authors** — `src/content/authors/<slug>/index.md`
- **Static pages** — `src/content/pages/` (e.g. 404)

Markdown uses **remark-toc** with heading `Taula de continguts` (see `astro.config.mjs`). Default locale for i18n is Catalan (`ca`), with `es` and `en` also listed in config.

Post listings support single-year and language filters combined with
title/description search. On mobile, the filter panel provides a year dropdown
and tappable single-selection language blocks; desktop uses dropdowns.
Category listings keep filters scoped to that category.

## Deployment

- **Vercel**: Import the repository to enable automatic Git deployments.
  Keep access to System Environment Variables enabled and use Node.js 26.
  [`vercel.json`](vercel.json) selects Astro, runs `npm run build` (including type
  checking), and publishes `dist/`. This is a static site; no adapter is required.
  Sitemap and social metadata use `VERCEL_PROJECT_PRODUCTION_URL`, or `VERCEL_URL`
  if the production domain is unavailable. Local builds use `http://localhost:4321`.
- **GitHub Pages**: **Deploy to GitHub Pages** runs automatically on configured
  push events and can also be run manually from Actions. The workflow sets the
  GitHub domain and repository base path;
  sitemap, metadata, links, and assets use those values for that build.
  Pages from a private personal repository requires GitHub Pro or higher.

## License

MIT (see [`package.json`](package.json) `license` field).
