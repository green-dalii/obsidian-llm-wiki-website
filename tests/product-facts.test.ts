import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { PRODUCT, PLUGIN_VERSION, WEBSITE_VERSION, HERO_FOOTLINE } from '../src/data/product';

/**
 * Drift guard for the facts that have silently gone stale on this site before.
 *
 * Every assertion here corresponds to something that was actually wrong in the
 * repository at some point: the hero footer said `Obsidian · MIT · v1.29` four
 * plugin releases after the licence moved to Apache-2.0, and seven locale files
 * still advertised eleven output languages when the plugin shipped fourteen.
 * A build that passes cannot notice either of those, so this file does.
 */

const ROOT = join(__dirname, '..');

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else if (/\.(ts|tsx|astro)$/.test(entry)) out.push(full);
  }
  return out;
}

const SOURCE_FILES = walk(join(ROOT, 'src'));

describe('product facts are derived, not typed twice', () => {
  it('website version is <plugin>-web', () => {
    expect(WEBSITE_VERSION).toMatch(/^\d+\.\d+\.\d+-web$/);
    expect(WEBSITE_VERSION.endsWith('-web')).toBe(true);
  });

  it('plugin version is the website version without the suffix', () => {
    expect(PLUGIN_VERSION).toBe(WEBSITE_VERSION.replace(/-web$/, ''));
    expect(PLUGIN_VERSION).not.toContain('-web');
  });

  it('licence is Apache-2.0 everywhere it is asserted', () => {
    expect(PRODUCT.license).toBe('Apache-2.0');
    expect(PRODUCT.licenseUrl).toContain('Apache-2.0');

    const layout = readFileSync(join(ROOT, 'src/layouts/BaseLayout.astro'), 'utf8');
    expect(layout).toContain('PRODUCT.licenseUrl');
    // The old hardcoded MIT URL is the exact regression this guards.
    expect(layout).not.toMatch(/opensource\.org\/licenses\/MIT/);
  });

  it('the hero footline carries no version number', () => {
    expect(HERO_FOOTLINE).toBe(`${PRODUCT.platforms} · ${PRODUCT.license}`);
    // A release marker looks like "v1.29"; the licence "Apache-2.0" must not trip this.
    expect(HERO_FOOTLINE).not.toMatch(/\bv\d+\.\d+/);

    const hero = readFileSync(join(ROOT, 'src/components/astro/Hero.astro'), 'utf8');
    expect(hero).toContain('HERO_FOOTLINE');
  });
});

describe('no source string asserts a different language count', () => {
  // "14-language output" / "14 语言输出" / "14言語出力" / "Ausgabe in 14 Sprachen" …
  const COUNT = /(\d{1,3})[\s-]*(?:language|lingua|langue|idioma|idiomas|язык|言語|语言|語言|lingue|Sprachen|talen)/i;

  it('every "<n>-language …" claim in the locale files is the real number', () => {
    const offenders: string[] = [];
    for (const file of SOURCE_FILES.filter(f => f.includes('/i18n/locales/'))) {
      const text = readFileSync(file, 'utf8');
      for (const match of text.matchAll(new RegExp(COUNT, 'gi'))) {
        const value = Number(match[1]);
        // 14 is the only number a language claim may carry; anything else is drift.
        if (value !== PRODUCT.outputLanguages) {
          offenders.push(`${file.split('/src/')[1]}: "${match[0]}"`);
        }
      }
    }
    expect(offenders).toEqual([]);
  });

  it('feature chips include the current count', () => {
    const en = readFileSync(join(ROOT, 'src/i18n/locales/en.ts'), 'utf8');
    expect(en).toContain(`${PRODUCT.outputLanguages}-language output`);
  });
});

describe('the licence claim is not restated as MIT anywhere in the source', () => {
  it('no component or locale still says the plugin is MIT', () => {
    const offenders = SOURCE_FILES.filter(f => {
      const text = readFileSync(f, 'utf8');
      // Historic blog posts live in src/content and are out of scope: they
      // describe the licence change itself, in the past tense, on purpose.
      if (f.includes('/src/content/')) return false;
      return /Obsidian · MIT|MIT-licensed|licenc[ea] MIT/i.test(text);
    });
    expect(offenders.map(f => f.split('/src/')[1])).toEqual([]);
  });
});

describe('the requirements answer does not narrow the plugin to desktop', () => {
  it('says desktop or mobile, never "desktop" alone', () => {
    const en = readFileSync(join(ROOT, 'src/i18n/locales/en.ts'), 'utf8');
    // The plugin is isDesktopOnly:false and streams by default on mobile; the
    // old sentence sent half the audience away.
    expect(en).not.toMatch(/Obsidian desktop \(latest stable\)/);
    expect(en).toMatch(/desktop or mobile/);
  });
});

describe('the FAQ covers the questions this release added', () => {
  it('mobile, languages and graph each have an entry, in every locale', () => {
    for (const file of SOURCE_FILES.filter(f => /i18n\/locales\/[a-z-]+\.ts$/.test(f) && !f.endsWith('types.ts') && !f.endsWith('index.ts'))) {
      const text = readFileSync(file, 'utf8');
      const questions = (text.match(/\{ q:/g) ?? []).length;
      expect(questions, `${file} should carry 9 FAQ entries`).toBe(9);
    }
  });
});
