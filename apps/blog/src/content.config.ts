import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({
    base: './src/content/posts',
    pattern: '*/index.mdx',
    generateId: ({ entry }) => entry.split('/')[0]!,
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      /** A draft is left out of the published site. `npm run drafts` shows it. */
      draft: z.boolean().default(false),
      cover: image(),
      coverAlt: z.string(),
      /** The colour behind the cover, usually the project's own. */
      background: z.string(),
    }),
});

export const collections = { posts };
