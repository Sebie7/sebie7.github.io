import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const text = z.coerce.string().nullish().transform((v) => v || undefined);
const list = z.array(z.coerce.string()).nullish().transform((v) => v ?? []);

const posts = defineCollection({
  loader: glob({
    base: './posts',
    pattern: ['*.md', '*/*.md', '!_*/**', '!_*', '!*/_*'],
    // The folder name becomes the page address.
    generateId: ({ entry }) =>
      entry.split('/')[0].replace(/\.md$/, '').trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, ''),
  }),
  schema: z.object({
    title: z.coerce.string(),
    date: z.coerce.date(),
    summary: text,
    type: z.enum(['CTF', 'Lab', 'Bug', 'Project', 'Notes']).default('Notes'),
    platform: text,
    category: text,
    difficulty: text,
    tools: list,
    tags: list,
    lang: z.enum(['en', 'ar']).default('en'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
