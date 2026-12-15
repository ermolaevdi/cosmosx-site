import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const radar = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/radar' }),
  schema: z.object({
    title: z.string(),
    lang: z.enum(['ru', 'en']),
    slugKey: z.string(),
    date: z.coerce.date(),
    category: z.enum(['robotics', 'cv-ml', 'ai-tools', 'ai-economics']),
    verdict: z.enum(['adopt', 'watch', 'hype']),
    summary: z.string(),
    readingTime: z.number().default(3),
    sourceName: z.string().optional(),
    sourceUrl: z.string().url().optional(),
    featured: z.boolean().default(false)
  })
});

const lab = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/lab' }),
  schema: z.object({
    title: z.string(),
    lang: z.enum(['ru', 'en']),
    slugKey: z.string(),
    date: z.coerce.date(),
    period: z.string(),
    role: z.string(),
    domain: z.enum(['robotics', 'cv-ml', 'product', 'embedded']),
    keyMetric: z.string(),
    stack: z.array(z.string()),
    github: z.string().url().optional(),
    summary: z.string(),
    cover: z.string().optional(),
    featured: z.boolean().default(true),
    order: z.number().default(10)
  })
});

export const collections = { radar, lab };
