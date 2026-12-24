import type { APIRoute } from 'astro';
import { posts, site } from '../data/posts';

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = ({ site: astroSite }) => {
  const base = astroSite ?? new URL('https://ladc.dev');
  const sorted = [...posts].sort((a, b) =>
    b.dateISO.localeCompare(a.dateISO)
  );

  const items = sorted
    .map((post) => {
      const url = new URL(`/blog/${post.slug}/`, base).toString();
      const published = new Date(`${post.dateISO}T09:00:00Z`).toUTCString();
      return [
        '    <item>',
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <pubDate>${published}</pubDate>`,
        `      <description>${escapeXml(post.description)}</description>`,
        `      <category>${escapeXml(post.category)}</category>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(site.author)} — Blog</title>
    <link>${escapeXml(new URL('/blog/', base).toString())}</link>
    <description>${escapeXml(site.description)}</description>
    <language>en</language>
    <atom:link href="${escapeXml(new URL('/rss.xml', base).toString())}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
