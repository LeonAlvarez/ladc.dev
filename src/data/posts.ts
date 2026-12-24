export interface Post {
  slug: string;
  title: string;
  description: string;
  author: string;
  authorImage: string;
  dateISO: string;
  dateDisplay: string;
  category: string;
  tags: string[];
  readingMinutes: number;
  content: string;
}

export const site = {
  name: 'LADC',
  author: 'León Alvarez',
  title: 'León Alvarez — Full-Stack Developer',
  description:
    "León Alvarez is a full-stack developer with 8 years of experience, helping companies build digital products and turn ideas into reality.",
  email: 'leon@leon-design.es',
  social: {
    github: 'https://github.com/LeonAlvarez',
    linkedin: 'https://www.linkedin.com/in/leon-alvarez-del-canto/',
    x: 'https://x.com/LeonAlvarez_',
  },
};

export const posts: Post[] = [
  {
    slug: 'migrating-ladc-dev-from-gatsby-to-astro',
    title: 'Migrating ladc.dev from Gatsby to Astro',
    description:
      'Why this site moved from Gatsby to Astro, how the content and styles were preserved, and what changed under the hood.',
    author: 'León Alvarez',
    authorImage: '/media/ladc.ab068043.jpg',
    dateISO: '2026-12-24',
    dateDisplay: 'December 24, 2026',
    category: 'Astro',
    tags: ['Astro', 'Migration', 'Performance'],
    readingMinutes: 5,
    content: `
      <p>This site started as a Gatsby project and ended up as a small, static Astro site. The goal wasn't a redesign for the sake of change — it was to keep the visual identity intact while making the project simpler to build, deploy, and maintain.</p>

      <h2>Why move away from Gatsby?</h2>
      <p>Gatsby gave the site a good start, but most of what this portfolio needs is static content and a handful of pages. Astro matches that shape much more directly: pages are plain HTML by default, components are simple, and there is no client-side framework runtime unless a page actually needs one.</p>
      <p>The result is a smaller build, a faster local loop, and fewer moving parts between a content edit and a shipped page.</p>

      <h2>Keeping the look intact</h2>
      <p>The existing markup and compiled styles were treated as the source of truth. Layouts and pages were rebuilt in Astro, interactive bits such as the services tabs and reveal animations were kept, and the public assets were moved into a single predictable folder.</p>
      <ul>
        <li>Shared base layout with consistent metadata and navigation.</li>
        <li>Reusable home, about, and blog pages built as Astro components.</li>
        <li>Static output that can be deployed to any CDN or static host.</li>
      </ul>

      <h2>What improved besides the build</h2>
      <p>Moving the site also made room for practical improvements: real page metadata, canonical URLs, a sitemap, a proper writing section, and content that reflects the work instead of placeholder copy. The site is still intentionally light — no unnecessary client-side JavaScript and no framework payload on pages that don't need one.</p>

      <h2>Lessons from the migration</h2>
      <p>Large visual rewrites and framework migrations don't need to happen at the same time. Keeping the design stable made it much easier to compare pages, catch regressions, and verify that the new build produced the same result in fewer steps.</p>
    `,
  },
  {
    slug: 'designing-backends-that-stay-simple',
    title: 'Designing backends that stay simple',
    description:
      'A few practical rules for APIs and services that remain easy to change long after the first deploy.',
    author: 'León Alvarez',
    authorImage: '/media/ladc.ab068043.jpg',
    dateISO: '2026-11-18',
    dateDisplay: 'November 18, 2026',
    category: 'Backend',
    tags: ['TypeScript', 'Architecture', 'Backend'],
    readingMinutes: 6,
    content: `
      <p>Backends rarely fail because a team chose the wrong framework. More often they become hard to work with because the boundaries between features, data access, and deployment concerns slowly blur. A simple backend is one where those boundaries are obvious.</p>

      <h2>Start with the boring shape</h2>
      <p>A request comes in, gets validated, reaches a focused piece of business logic, and talks to storage through a small interface. That's usually enough. Keeping handlers thin and putting decisions in dedicated modules makes features easier to test and makes it harder to accidentally mix infrastructure code into every endpoint.</p>
      <pre><code>handler → validation → service → repository</code></pre>

      <h2>Prefer explicit contracts</h2>
      <p>Typed inputs and outputs at the edges of a service pay for themselves quickly. They catch integration mistakes close to the source, document the shape of the API, and give clients something stable to depend on. Runtime validation still matters for data crossing a trust boundary — types alone don't protect an API from malformed requests.</p>

      <h2>Keep infrastructure replaceable</h2>
      <p>Databases, queues, and third-party APIs will outlive some of the code written around them. Wrapping external dependencies behind small modules keeps vendor-specific details out of business logic and makes local development and testing much less painful.</p>
      <ul>
        <li>Keep one clear place where a dependency is configured.</li>
        <li>Return domain-shaped results instead of raw client objects.</li>
        <li>Make background work explicit rather than hiding it inside request handlers.</li>
      </ul>

      <h2>Optimise for reading</h2>
      <p>The next developer reading an endpoint should be able to understand what it does without tracing five layers of abstraction. Small files, consistent naming, and a little duplication are often better than a clever shared utility that only makes sense in one context.</p>

      <h2>Ship, observe, simplify</h2>
      <p>Simple systems still need feedback. Structured logs and a few meaningful metrics make it possible to see what is actually happening. Once a path is understood, simplify it again: remove unused branches, tighten interfaces, and delete code that no longer earns its place.</p>
    `,
  },
  {
    slug: 'practical-ai-integrations-for-small-teams',
    title: 'Practical AI integrations for small teams',
    description:
      'Where AI actually helps in day-to-day products, and how to integrate it without adding unnecessary complexity.',
    author: 'León Alvarez',
    authorImage: '/media/ladc.ab068043.jpg',
    dateISO: '2026-10-06',
    dateDisplay: 'October 6, 2026',
    category: 'AI',
    tags: ['AI', 'Automation', 'Product'],
    readingMinutes: 5,
    content: `
      <p>AI features are most useful when they remove a small, concrete friction from a workflow. For a small team, that usually means starting narrow: summarising, routing, searching, or drafting. The interesting part isn't the model itself — it's how the feature fits into the product around it.</p>

      <h2>Pick a workflow, not a demo</h2>
      <p>Before adding a chat box, identify the task people already repeat. Triaging incoming messages, turning notes into structured drafts, or finding the right document in a pile of files are all good candidates because success is easy to recognise. If nobody can describe what a good result looks like, the integration isn't ready.</p>

      <h2>Keep humans in the loop</h2>
      <p>AI output should be easy to inspect, edit, and reject. A draft that a person can adjust is often more valuable than a fully automated action. Clear affordances — show the source, make the edit path obvious, and log what changed — build trust much faster than a model that tries to do everything at once.</p>

      <h2>Design the fallback first</h2>
      <p>External model providers can be slow, unavailable, or more expensive than expected. A product should still work when an AI call fails: show a helpful error, preserve the user's work, and make retrying straightforward. Caching common requests and limiting expensive calls at the edge keeps both latency and cost predictable.</p>

      <h2>A small integration checklist</h2>
      <ul>
        <li>Define the input and output shape before choosing a model.</li>
        <li>Keep secrets on the server and log requests with clear privacy rules.</li>
        <li>Measure whether the feature saves time or improves the outcome.</li>
        <li>Start with one workflow; expand only after it earns trust.</li>
      </ul>

      <p>Good AI features tend to feel like good product features: quick to understand, safe to use, and unobtrusive when they aren't needed.</p>
    `,
  },
  {
    slug: 'choosing-a-frontend-stack-that-ages-well',
    title: 'Choosing a frontend stack that ages well',
    description:
      'How to balance developer experience, performance, and long-term maintainability when picking tools for the web.',
    author: 'León Alvarez',
    authorImage: '/media/ladc.ab068043.jpg',
    dateISO: '2026-09-22',
    dateDisplay: 'September 22, 2026',
    category: 'Frontend',
    tags: ['Frontend', 'Astro', 'Engineering'],
    readingMinutes: 5,
    content: `
      <p>Frontend tooling changes quickly, which makes it tempting to pick whatever is newest. A stack that ages well is usually a quieter choice: a clear rendering model, standard browser APIs, and a set of dependencies that can survive a few upgrade cycles without turning the codebase upside down.</p>

      <h2>Match the tool to the content</h2>
      <p>Not every page needs an interactive application. Marketing pages, documentation, and blogs benefit from static rendering and minimal JavaScript. Product screens with rich state may need a client framework. Being able to choose per page — instead of forcing every route through the same runtime — is a real advantage.</p>

      <h2>Prefer well-defined edges</h2>
      <p>Your components should know as little as possible about where their data comes from. Passing plain props into presentational components and keeping data loading close to the route makes it easier to change backends, add caching, or render the same UI in a different context later.</p>

      <h2>What to look for in a stack</h2>
      <ul>
        <li>Clear defaults and a straightforward production build.</li>
        <li>Accessible primitives and sensible HTML output.</li>
        <li>An upgrade path that doesn't require rewriting your own patterns.</li>
        <li>A community that documents real production problems.</li>
      </ul>

      <h2>Invest in the things that don't change</h2>
      <p>Semantic HTML, responsive CSS, accessibility, page performance, and clear content structure outlast every framework. Time spent on those foundations makes any future migration easier and makes the current product better for real visitors today.</p>

      <p>The best stack is the one your team can understand, ship with, and revisit in six months without dreading the first pull request.</p>
    `,
  },
];

export const postsBySlug = new Map(posts.map((post) => [post.slug, post]));
