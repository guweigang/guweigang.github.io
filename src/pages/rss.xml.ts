import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = (await getCollection('blog'))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .slice(0, 30);

  return rss({
    title: '愚者 — 布尔软件 Bullsoft 创始人博客',
    description: '记录关于产品设计、软件架构与独立商业化的真实思考。',
    site: context.site ?? 'https://guweigang.com',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: `/${post.data.permalink}/`,
    })),
    customData: `<language>zh-cn</language>`,
  });
}
