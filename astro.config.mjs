import { defineConfig } from 'astro/config';

const legacyBlogSlugs = [
  'create-and-deploy-a-blog-with-simple',
  'getting-started-with-nextjs',
  'how-to-identify-high-intent-leads',
  'why-we-think-simple-is-good-for-developers',
  'getting-started-with-vuejs-and-stripe',
  'how-to-work-with-friendly-apis',
  'introducing-the-testing-field-guide',
  'community-digest-summer-edition',
];

const redirects = Object.fromEntries(
  legacyBlogSlugs.map((slug) => [`/blog/${slug}`, '/blog/'])
);

export default defineConfig({
  site: 'https://ladc.dev',
  output: 'static',
  redirects,
});
