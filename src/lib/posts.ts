import { getCollection } from 'astro:content';

export const allPosts = async () =>
  (await getCollection('posts', ({ data }) => !data.draft)).sort((a, b) => +b.data.date - +a.data.date);

export const day = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
