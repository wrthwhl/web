import { getCollection } from 'astro:content';

const drafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

/** Newest first, without drafts on the published site. */
export async function allPosts() {
  const posts = await getCollection(
    'posts',
    ({ data }) => drafts || !data.draft,
  );
  return posts.sort((a, b) => +b.data.date - +a.data.date);
}

/** "31 December 2026", or "31 Dec" when short. */
export const day = (date: Date, month: 'long' | 'short') =>
  date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month,
    year: month === 'long' ? 'numeric' : undefined,
    timeZone: 'UTC',
  });
