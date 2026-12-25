import rss from '@astrojs/rss';
import { allPosts } from '../lib/posts';
import me from '../../me.json';

export const GET = async (ctx) =>
  rss({
    title: me.name,
    description: me.description,
    site: ctx.site,
    items: (await allPosts()).map((p) => ({
      title: p.data.title, pubDate: p.data.date, description: p.data.summary, link: `/writeups/${p.id}/`,
    })),
  });
