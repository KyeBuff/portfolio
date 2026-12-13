import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Blog posts (phase 2). Drafts show in `npm run dev` but are left out of production builds. */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    topic: z.string(),
    pubDate: z.coerce.date().optional(),
    readingMinutes: z.number().int().positive().optional(),
    draft: z.boolean().default(true),
    featured: z.boolean().default(false),
  }),
});

export const collections = { blog };
