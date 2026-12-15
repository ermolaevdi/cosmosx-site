import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = (await getCollection('radar', ({ data }) => data.lang === 'en'))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  return rss({
    title: 'Dmitriy Ermolaev – CosmosX',
    description: 'Notes on robotics, computer vision, practical AI tools, and AI economics.',
    site: context.site ?? 'https://cosmosx.ru',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.summary,
      link: `/en/radar/${post.data.slugKey}/`
    }))
  });
}
