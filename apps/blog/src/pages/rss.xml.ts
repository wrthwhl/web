import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { allPosts } from '../posts.ts';

export async function GET({ site }: APIContext) {
  return rss({
    title: 'Marco Kunz',
    description: 'Notes on things I build.',
    site: site!,
    items: (await allPosts()).map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: `/posts/${id}/`,
    })),
  });
}
