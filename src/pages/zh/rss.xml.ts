import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';

export async function GET(context: APIContext) {
  const posts = (await getCollection('blog-zh')).sort(
    (a: CollectionEntry<'blog-zh'>, b: CollectionEntry<'blog-zh'>) =>
      b.data.date.getTime() - a.data.date.getTime(),
  );

  return rss({
    title: 'Karpathy LLM Wiki 博客',
    description: '版本更新、上手教程，以及每个设计决定背后的理由。',
    site: context.site!,
    items: posts.map((post: CollectionEntry<'blog-zh'>) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/zh/blog/posts/${post.id}/`,
      categories: post.data.tags,
    })),
    customData: '<language>zh-CN</language>',
  });
}
