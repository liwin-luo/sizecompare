import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Guides — long-form SEO articles (one markdown file per guide).
 * Numbers inside a guide must come from the cited sources or from
 * src/data/library.ts entries that carry their own provenance.
 */
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    /** Page title without the brand suffix (BaseLayout appends " | SizeCompare"). */
    title: z.string().min(1),
    /** Meta description, keep ≤ 160 chars. */
    description: z.string().min(1).max(160),
    /** On-page H1. */
    heading: z.string().min(1),
    publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    faq: z
      .array(
        z.object({
          question: z.string().min(1),
          answer: z.string().min(1),
        }),
      )
      .min(1),
    sources: z
      .array(
        z.object({
          title: z.string().min(1),
          publisher: z.string().min(1),
          url: z.string().url(),
          accessed: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
        }),
      )
      .min(1),
  }),
});

export const collections = { guides };
