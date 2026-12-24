# ladc.dev

Personal site and writing of León Alvarez, built with [Astro](https://astro.build/).

## Features

- Static pages for home, about, blog index, and blog posts
- Shared layout with canonical URLs, Open Graph, Twitter cards, and JSON-LD
- Dynamic XML sitemap (`/sitemap.xml`) and RSS feed (`/rss.xml`)
- Blog posts defined in `src/data/posts.ts`, with category filtering on the index
- Sticky header with active navigation, skip link, custom 404 page, and favicon
- Existing visual design and styles preserved; site-specific styles live in `public/css/site.css`

## Project structure

```text
public/            static assets, compiled legacy CSS, media
src/components/    SiteHeader, SiteFooter
src/data/          site metadata and blog posts
src/fragments/     legacy HTML markup reused by pages
src/layouts/       base HTML document
src/pages/         routes (home, about, blog, 404, sitemap, RSS)
src/scripts/       progressive enhancements (reveal animations, tabs)
```

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The static output is generated in `dist/` and deployed by Netlify.
