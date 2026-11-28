import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts: src/content/blog/<slug>.md, or src/content/blog/<slug>/index.md with images beside it.
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string().max(160),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        heroImage: image().optional(),
        heroAlt: z.string().optional(),
        tags: z.array(z.string()).default([]),
        draft: z.boolean().default(false),
      })
      .refine((d) => !d.heroImage || d.heroAlt, {
        message: 'heroAlt is required when heroImage is set',
        path: ['heroAlt'],
      }),
});

// Standalone pages: src/content/pages/<slug>.md is served at /<slug>/.
const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
  }),
});

// The home page: src/content/home.md. Frontmatter fills the sections; the body (optional) appears under the intro.
const home = defineCollection({
  loader: glob({ base: './src/content', pattern: 'home.{md,mdx}' }),
  schema: z.object({
    eyebrow: z.string().optional(),
    title: z.string(),
    lede: z.string(),
    links: z
      .array(
        z.object({
          label: z.string(),
          href: z.string(),
          variant: z.enum(['primary', 'secondary']).optional(),
        }),
      )
      .default([]),
    recentPosts: z
      .object({
        title: z.string().default('Recent writing'),
        count: z.number().int().min(0).default(6),
      })
      .default({ title: 'Recent writing', count: 6 }),
    newsletter: z
      .object({
        show: z.boolean().default(false),
        title: z.string().default('Newsletter'),
        body: z.string().default(''),
      })
      .default({ show: false, title: 'Newsletter', body: '' }),
  }),
});

export const collections = { blog, pages, home };
