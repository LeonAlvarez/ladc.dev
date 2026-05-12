export interface Post {
  slug: string;
  title: string;
  author: string;
  authorImage: string;
  dateISO: string;
  dateDisplay: string;
  description: string;
}

export const site = {
  name: 'LADC',
  title: 'LADC - FullStack Developer',
  description:
    "León Alvarez a fullstack developer with 8 years of experience, helping companies to build their digital products & turning ideas into reality.",
  postDescription:
    "In this blog post, we'll share technical details on how we built this state-of-the-art web form tracking system, and describe how teams at Simple interact with the data quality metrics that underlie our design builder network.",
};

export const posts: Post[] = [
  {
    slug: 'community-digest-summer-edition',
    title: 'Community Digest: Summer Edition',
    author: 'Alexandra Moore',
    authorImage: '/media/blog-author-01.jpg',
    dateISO: '2020-07-09',
    dateDisplay: 'July 9, 2020',
    description: site.postDescription,
  },
  {
    slug: 'create-and-deploy-a-blog-with-simple',
    title: 'Create and Deploy a blog with Simple',
    author: 'Mark Cruppet',
    authorImage: '/media/blog-author-02.jpg',
    dateISO: '2020-07-20',
    dateDisplay: 'July 20, 2020',
    description: site.postDescription,
  },
  {
    slug: 'getting-started-with-nextjs',
    title: 'Getting started with Next.js',
    author: 'Alexandra Moore',
    authorImage: '/media/blog-author-01.jpg',
    dateISO: '2020-07-19',
    dateDisplay: 'July 19, 2020',
    description: site.postDescription,
  },
  {
    slug: 'getting-started-with-vuejs-and-stripe',
    title: 'Getting started with Vue.js and Stripe',
    author: 'Mark Cruppet',
    authorImage: '/media/blog-author-02.jpg',
    dateISO: '2020-07-15',
    dateDisplay: 'July 15, 2020',
    description: site.postDescription,
  },
  {
    slug: 'how-to-identify-high-intent-leads',
    title: 'How to identify high-intent leads',
    author: 'Alexandra Moore',
    authorImage: '/media/blog-author-01.jpg',
    dateISO: '2020-07-18',
    dateDisplay: 'July 18, 2020',
    description: site.postDescription,
  },
  {
    slug: 'how-to-work-with-friendly-apis',
    title: 'How to work with friendly APIs',
    author: 'Mark Cruppet',
    authorImage: '/media/blog-author-02.jpg',
    dateISO: '2020-07-14',
    dateDisplay: 'July 14, 2020',
    description: site.postDescription,
  },
  {
    slug: 'introducing-the-testing-field-guide',
    title: 'Introducing the Testing Field Guide',
    author: 'Alexandra Moore',
    authorImage: '/media/blog-author-01.jpg',
    dateISO: '2020-07-12',
    dateDisplay: 'July 12, 2020',
    description: site.postDescription,
  },
  {
    slug: 'why-we-think-simple-is-good-for-developers',
    title: 'Why we think Simple is good for developers',
    author: 'Mark Cruppet',
    authorImage: '/media/blog-author-02.jpg',
    dateISO: '2020-07-17',
    dateDisplay: 'July 17, 2020',
    description: site.postDescription,
  },
];

export const postsBySlug = new Map(posts.map((post) => [post.slug, post]));
