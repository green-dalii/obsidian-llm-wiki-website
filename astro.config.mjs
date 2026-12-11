import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import icon from 'astro-icon';
import mermaid from 'astro-mermaid';
import fs from 'node:fs';
import path from 'node:path';

function buildBlogDateInfo() {
  const postDates = new Map();
  const latestByLocale = new Map();
  const sources = [
    { locale: 'en', dir: './src/content/blog' },
    { locale: 'zh', dir: './src/content/blog-zh' },
  ];
  for (const { locale, dir } of sources) {
    const abs = path.resolve(dir);
    if (!fs.existsSync(abs)) continue;
    for (const file of fs.readdirSync(abs)) {
      if (!file.endsWith('.md')) continue;
      const text = fs.readFileSync(path.join(abs, file), 'utf8');
      const modMatch = text.match(/^dateModified:\s*(.+)$/m);
      const dateMatch = text.match(/^date:\s*(.+)$/m);
      const raw = (modMatch?.[1] ?? dateMatch?.[1])?.trim();
      if (raw) {
        const slug = file.replace(/\.md$/, '');
        const date = new Date(raw).toISOString().split('T')[0];
        postDates.set(`${locale}:${slug}`, date);
        const prev = latestByLocale.get(locale);
        if (!prev || date > prev) latestByLocale.set(locale, date);
      }
    }
  }
  return { postDates, latestByLocale };
}

const { postDates: blogDateMap, latestByLocale } = buildBlogDateInfo();

// https://astro.build/config
export default defineConfig({
  site: 'https://llmwiki.greenerai.top',
  output: 'static',
  integrations: [
    mermaid({
      theme: 'dark',
    }),
    mdx(),
    react(),
    icon(),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', zh: 'zh', ja: 'ja', ko: 'ko', de: 'de', es: 'es', fr: 'fr', pt: 'pt', it: 'it', ru: 'ru', 'zh-tw': 'zh-TW' },
      },
      serialize(item) {
        const url = item.url;
        if (url) {
          const postMatch = url.match(/(\/zh)?\/blog\/posts\/([^/]+)\/?$/);
          if (postMatch) {
            const locale = postMatch[1] ? 'zh' : 'en';
            const date = blogDateMap.get(`${locale}:${postMatch[2]}`);
            if (date) return { ...item, lastmod: date };
          }
          const indexMatch = url.match(/(\/zh)?\/blog\/?$/);
          if (indexMatch) {
            const locale = indexMatch[1] ? 'zh' : 'en';
            const latest = latestByLocale.get(locale);
            if (latest) return { ...item, lastmod: latest };
          }
        }
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh', 'ja', 'ko', 'de', 'es', 'fr', 'pt', 'it', 'ru', 'zh-tw'],
    routing: {
      prefixDefaultLocale: false, // EN: /, ZH: /zh/
    },
  },
  server: {
    port: 3000,
  },
  build: {
    assets: 'assets',
  },
});
