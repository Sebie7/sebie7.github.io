import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import obsidianImages from './src/lib/obsidian-images.mjs';

export default defineConfig({
  site: 'https://sebie7.github.io',
  integrations: [sitemap()],
  markdown: {
    processor: unified({ remarkPlugins: [obsidianImages], smartypants: false }),
    shikiConfig: { themes: { light: 'github-light-high-contrast', dark: 'github-dark-dimmed' }, defaultColor: false },
  },
});
