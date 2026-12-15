import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = (await getCollection('radar', ({ data }) => data.lang === 'ru'))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  return rss({
    title: 'Дмитрий Ермолаев – CosmosX',
    description: 'Заметки про робототехнику, компьютерное зрение, ИИ-инструменты и экономику ИИ.',
    site: context.site ?? 'https://cosmosx.ru',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.summary,
      link: `/radar/${post.data.slugKey}/`
    }))
  });
}
