import type { APIRoute } from 'astro';
import { posts } from '../data/posts';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://ladc.dev');
  const pages = [
    { path: '/', priority: '1.0' },
    { path: '/about/', priority: '0.8' },
    { path: '/blog/', priority: '0.8' },
  ];

  const urls = [
    ...pages.map(
      (page) =>
        `  <url>\n    <loc>${new URL(page.path, base).toString()}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${page.priority}</priority>\n  </url>`
    ),
    ...posts.map(
      (post) =>
        `  <url>\n    <loc>${new URL(`/blog/${post.slug}/`, base).toString()}</loc>\n    <lastmod>${post.dateISO}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>`
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
