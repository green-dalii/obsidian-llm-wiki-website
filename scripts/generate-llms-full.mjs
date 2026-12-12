#!/usr/bin/env node
/**
 * Generate public/llms-full.txt deterministically from:
 * - public/llms.txt (curated overview, authoritative claims, links)
 * - src/content/blog/*.md (full English corpus, sorted newest-first)
 * - src/content/blog-zh/*.md (indexed catalog with canonical URLs)
 *
 * Run via: npm run generate:llms
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE_URL = 'https://llmwiki.greenerai.top';

function unquote(value) {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
  }
  return trimmed;
}

function parseFrontmatter(raw, filePath) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    throw new Error(`Missing YAML frontmatter delimiter in ${filePath}`);
  }
  const [, fmBlock, body] = match;
  const data = {};
  for (const line of fmBlock.split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, rawVal] = kv;
    const val = rawVal.trim();
    if (val.startsWith('[') && val.endsWith(']')) {
      try {
        data[key] = JSON.parse(val);
      } catch {
        data[key] = val
          .slice(1, -1)
          .split(',')
          .map((item) => unquote(item))
          .filter(Boolean);
      }
    } else {
      data[key] = unquote(val);
    }
  }
  return { data, body: body.trim() };
}

function toIsoDate(raw) {
  if (!raw) return '';
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return String(raw);
  return d.toISOString().split('T')[0];
}

function loadPosts(relDir, urlPrefix) {
  const absDir = path.join(ROOT, relDir);
  const files = fs
    .readdirSync(absDir)
    .filter((f) => f.endsWith('.md'))
    .sort();

  return files
    .map((file) => {
      const slug = file.replace(/\.md$/, '');
      const fullPath = path.join(absDir, file);
      const raw = fs.readFileSync(fullPath, 'utf8');
      const { data, body } = parseFrontmatter(raw, fullPath);
      const date = toIsoDate(data.date);
      const dateModified = toIsoDate(data.dateModified);
      return {
        slug,
        url: `${SITE_URL}${urlPrefix}${slug}/`,
        title: data.title || slug,
        description: data.description || '',
        date,
        dateModified,
        tags: Array.isArray(data.tags) ? data.tags : [],
        body,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

function shiftMarkdownHeadings(markdown, levels = 2) {
  const prefix = '#'.repeat(levels);
  let inFence = false;
  return markdown
    .split('\n')
    .map((line) => {
      if (/^```/.test(line.trim())) {
        inFence = !inFence;
        return line;
      }
      if (inFence) return line;
      const heading = line.match(/^(#{1,6})(\s+.*)$/);
      if (!heading) return line;
      const hashes = (heading[1] + prefix).slice(0, 6);
      return `${hashes}${heading[2]}`;
    })
    .join('\n');
}

const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const websiteVersion = pkg.version;
const pluginVersion = websiteVersion.replace(/-web$/, '');

const llmsSummary = fs.readFileSync(path.join(ROOT, 'public/llms.txt'), 'utf8').trim();
const enPosts = loadPosts('src/content/blog', '/blog/posts/');
const zhPosts = loadPosts('src/content/blog-zh', '/zh/blog/posts/');

const sections = [
  `# llms-full.txt — Full documentation digest for Karpathy LLM Wiki`,
  `# Canonical URL: ${SITE_URL}/llms-full.txt`,
  `# Concise index: ${SITE_URL}/llms.txt`,
  `# Website version: v${websiteVersion} (documents plugin v${pluginVersion})`,
  `# Contents: site overview + ${enPosts.length} full English blog posts + ${zhPosts.length}-post Chinese index`,
  '',
  '---',
  '',
  '## Part 1: Site overview and authoritative manifest (from /llms.txt)',
  '',
  llmsSummary,
  '',
  '---',
  '',
  `## Part 2: Complete English blog index (${enPosts.length} posts)`,
  '',
  ...enPosts.map((p) => {
    const meta = [p.date, p.tags.length ? p.tags.join(', ') : ''].filter(Boolean).join(' · ');
    return `- [${p.title}](${p.url}) (${meta})${p.description ? `: ${p.description}` : ''}`;
  }),
  '',
  '---',
  '',
  `## Part 3: Full English blog articles (${enPosts.length} posts)`,
  '',
];

for (const post of enPosts) {
  sections.push(`### ${post.title}`);
  sections.push('');
  sections.push(`- URL: ${post.url}`);
  if (post.date) sections.push(`- Published: ${post.date}`);
  if (post.dateModified) sections.push(`- Updated: ${post.dateModified}`);
  if (post.tags.length) sections.push(`- Tags: ${post.tags.join(', ')}`);
  if (post.description) sections.push(`- Summary: ${post.description}`);
  sections.push('');
  sections.push(shiftMarkdownHeadings(post.body, 2));
  sections.push('');
  sections.push('---');
  sections.push('');
}

sections.push(`## Part 4: Chinese blog index (${zhPosts.length} posts — full text available at each URL)`);
sections.push('');
for (const post of zhPosts) {
  const meta = [post.date, post.tags.length ? post.tags.join(', ') : ''].filter(Boolean).join(' · ');
  sections.push(`- [${post.title}](${post.url}) (${meta})${post.description ? `: ${post.description}` : ''}`);
}
sections.push('');

const output = `${sections.join('\n')}`;
const outPath = path.join(ROOT, 'public/llms-full.txt');
fs.writeFileSync(outPath, output, 'utf8');

const sizeKb = (Buffer.byteLength(output, 'utf8') / 1024).toFixed(1);
console.log(
  `Generated public/llms-full.txt (${sizeKb} KB, ${enPosts.length} full EN posts, ${zhPosts.length} ZH indexed posts)`,
);
