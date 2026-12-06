import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.string().default('历史归档'),
    tags: z.array(z.string()).default([]),
    productTag: z.string().optional(),
    productColor: z.enum(['blue', 'emerald', 'purple', 'zinc']).default('zinc'),
    readTime: z.string().optional(),
    description: z.string().default(''),
    permalink: z.string(),
    callout: z
      .object({
        name: z.string(),
        tagline: z.string(),
        description: z.string(),
        url: z.string(),
        buttonText: z.string(),
      })
      .optional(),
  }),
});

export const collections = { blog };
