import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

/**
 * The voice guard.
 *
 * VOICE.md describes the site's voice and the six habits that made the old copy
 * read as machine-written. A standard nobody can check is a standard that
 * decays, and this site had already drifted once: the landing page and twenty
 * older posts were written to the "apple.com tier" rule and still came out
 * symmetrical, triadic and synthetic.
 *
 * So the rules are turned into assertions. Each one below corresponds to a
 * habit the old copy actually had — this file is not a generic lint, it is the
 * list of failures we are not allowed to repeat.
 *
 * Extend this file when a rule is added to VOICE.md. Do not trust review.
 */

const ROOT = join(__dirname, '..');

const BLOG_EN = join(ROOT, 'src/content/blog');
const BLOG_ZH = join(ROOT, 'src/content/blog-zh');

const blogFiles = (dir: string) =>
  readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => join(dir, f));

const ALL_BLOG = [...blogFiles(BLOG_EN), ...blogFiles(BLOG_ZH)];

const localeFiles = readdirSync(join(ROOT, 'src/i18n/locales'))
  .filter((f) => f.endsWith('.ts') && f !== 'types.ts' && f !== 'index.ts')
  .map((f) => join(ROOT, 'src/i18n/locales', f));

const componentFiles = readdirSync(join(ROOT, 'src/components/astro'))
  .filter((f) => f.endsWith('.astro'))
  .map((f) => join(ROOT, 'src/components/astro', f));

const rel = (f: string) => f.split('/src/').pop() || f;

/** Lines of a markdown file, with fenced code blocks removed. */
function proseLines(file: string): string[] {
  const out: string[] = [];
  let inFence = false;
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    if (line.trimStart().startsWith('\u0060\u0060\u0060')) {
      inFence = !inFence;
      continue;
    }
    if (!inFence) out.push(line);
  }
  return out;
}

describe('blog headings are claims, not templates', () => {
  const BANNED = [
    /^next steps$/i,
    /^practical tips$/i,
    /^limitations$/i,
    /^configuration options$/i,
    /^relation to /i,
    /^the bigger picture$/i,
    /^what'?s next$/i,
    /^step \d+/i,
    /^phase \d+/i,
    /^layer \d+/i,
    /^summary$/i,
    /^conclusion$/i,
    /^下一步$/,
    /^实用技巧$/,
    /^注意事项$/,
  ];

  // A heading that is only a number and a noun is scaffolding: it announces a
  // count instead of making a claim. "Three folders, and what each one is for"
  // is fine — it says something; "Three Types of Contradictions" does not.
  const COUNT_ONLY = /^(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\s+[\w\u4e00-\u9fff]+(\s+of\s+[\w\u4e00-\u9fff]+)?$/i;
  const COUNT_ONLY_ZH = /^[一二三四五六七八九十](种|类|大|个|步|点|条)$/;

  it('no post uses a templated H2', () => {
    const offenders: string[] = [];
    for (const file of ALL_BLOG) {
      for (const line of proseLines(file)) {
        const m = /^##\s+(.*)$/.exec(line);
        if (!m) continue;
        const heading = m[1].trim();
        const templated =
          BANNED.some((re) => re.test(heading)) ||
          COUNT_ONLY.test(heading) ||
          COUNT_ONLY_ZH.test(heading);
        if (templated) offenders.push(rel(file) + ': "## ' + heading + '"');
      }
    }
    expect(offenders).toEqual([]);
  });

  it('no post opens with a definitional heading', () => {
    const offenders: string[] = [];
    for (const file of ALL_BLOG) {
      const m = /^##\s+(.*)$/m.exec(readFileSync(file, 'utf8'));
      if (!m) continue;
      if (/^the \w+ (problem|gap|insight)$/i.test(m[1].trim())) {
        offenders.push(rel(file) + ': "## ' + m[1].trim() + '"');
      }
    }
    expect(offenders).toEqual([]);
  });
});

describe('no bold lead-in opens a paragraph', () => {
  // "**Burden 1: Page creation.**" — a table of contents wearing a paragraph's
  // clothes. The form the guard catches is a bold label followed by prose on the
  // same line. A bold on its own line (a field label, a template field, a
  // callout) is fine, and a bold inside a fenced block is fine.
  it('no line starts with a bold label and then carries on', () => {
    const offenders: string[] = [];
    for (const file of ALL_BLOG) {
      for (const line of proseLines(file)) {
        const m = /^\*\*(.+?)\*\*(.*)$/.exec(line);
        if (!m) continue;
        if (!m[2].trim()) continue;
        offenders.push(rel(file) + ': "' + m[0].slice(0, 60) + '"');
      }
    }
    expect(offenders).toEqual([]);
  });
});

describe('the banned vocabulary stays banned', () => {
  const WORDS = [
    'seamless', 'robust', 'effortless', 'unlock', 'elevate', 'empower',
    'delve', 'leverage', 'game-changing', 'cutting-edge', 'revolutionary',
    'curated', 'bespoke', 'synergy', 'holistic',
  ];

  it('no locale, blog post or component uses them', () => {
    const offenders: string[] = [];
    const scan = (file: string) => {
      const text = readFileSync(file, 'utf8').toLowerCase();
      for (const w of WORDS) {
        if (text.includes(w)) offenders.push(rel(file) + ': "' + w + '"');
      }
    };
    for (const f of localeFiles) scan(f);
    for (const f of blogFiles(BLOG_EN)) scan(f);
    for (const f of componentFiles) scan(f);
    expect(offenders).toEqual([]);
  });
});

describe('landing-page cards obey the mechanical limits', () => {
  it('feature card descriptions stay under 28 words in every locale', () => {
    const offenders: string[] = [];
    for (const file of localeFiles) {
      const text = readFileSync(file, 'utf8');
      for (const key of ['organizeDesc', 'conversationalDesc', 'smartFixDesc', 'citationsDesc']) {
        const block = new RegExp(key + ": '([^']*)'").exec(text);
        if (!block) continue;
        const words = block[1].split(/\s+/).filter(Boolean).length;
        if (words > 28) {
          offenders.push(file.split('/').pop() + ': ' + key + ' ' + words + ' words');
        }
      }
    }
    expect(offenders).toEqual([]);
  });
});

describe('the trust section states behaviour, not adjectives', () => {
  it('every trust body is under twelve words', () => {
    const offenders: string[] = [];
    for (const file of localeFiles) {
      const text = readFileSync(file, 'utf8');
      const block = text.slice(text.indexOf('trust: {'));
      for (const m of block.matchAll(/desc: '([^']*)'/g)) {
        const words = m[1].split(/\s+/).filter(Boolean).length;
        if (/[\u3040-\u30ff\u4e00-\u9fff]/.test(m[1])) continue;
        if (words > 12) {
          offenders.push(file.split('/').pop() + ': "' + m[1] + '" (' + words + ' words)');
        }
      }
    }
    expect(offenders).toEqual([]);
  });
});

describe('the hero does not promise and negate in the same breath', () => {
  const NEGATIONS = [
    /\bno\b/gi, /\bnot\b/gi, /\bnever\b/gi, /\bwithout\b/gi,
    /\bnothing\b/gi, /\bnobody\b/gi, /\bkein\b/gi, /\bnicht\b/gi,
    /\bpas\b/gi, /\bnon\b/gi, /\bnão\b/gi, /\bnada\b/gi,
    /\bsans\b/gi, /\bнет\b/gi, /\bне\b/gi, /\b없/gi,
  ];

  it('hero titles are not built from repeated negation', () => {
    const offenders: string[] = [];
    for (const file of localeFiles) {
      const text = readFileSync(file, 'utf8');
      const t1 = /title1: '([^']*)'/.exec(text);
      const t2 = /title2: '([^']*)'/.exec(text);
      if (!t1 || !t2) continue;
      for (const t of [t1[1], t2[1]]) {
        let count = 0;
        for (const re of NEGATIONS) count += (t.match(re) || []).length;
        if (count >= 2) offenders.push(file.split('/').pop() + ': "' + t + '"');
      }
    }
    expect(offenders).toEqual([]);
  });
});

describe('the voice standard is written down where the rules are', () => {
  it('VOICE.md exists and names the six habits', () => {
    const text = readFileSync(join(ROOT, 'VOICE.md'), 'utf8');
    for (const habit of [
      'Symmetry',
      'Negation',
      'Enumerative scaffolding',
      'Bold lead-ins',
      'Abstract nouns',
      'Uniform temperature',
    ]) {
      expect(text, 'VOICE.md should describe the "' + habit + '" habit').toContain(habit);
    }
  });

  it('AGENTS.md points at VOICE.md instead of the old standard', () => {
    const text = readFileSync(join(ROOT, 'AGENTS.md'), 'utf8');
    expect(text).toContain('VOICE.md');
    expect(text).not.toContain('Copywriting standard — Apple.com tier');
  });
});
