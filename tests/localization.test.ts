/**
 * Localization guard.
 *
 * The mechanical half of `LOCALIZATION.md`. The editorial half — is this
 * sentence one a native would write — cannot be tested; the tells can.
 *
 * Each rule below corresponds to a defect actually found in this repo, not to
 * a style preference:
 *
 *   1. CJK punctuation   — ASCII "," and "." arrived with the English text.
 *   2. CJK/Latin spacing — "在vault里" instead of "在 vault 里".
 *   3. Register mixing   — fr drifting between vous and tu, de between du and Sie.
 *   4. Calques           — "taxonomy" translated as a jargon noun, the signature
 *                          of a sentence translated rather than written (§1).
 *   5. Untranslated      — an English sentence left in a locale file.
 *
 * Scope is *copy*: everything rendered as the site's own voice. The scenario
 * sample notes (`sourceNote`, `extractedItems`) are excluded — they imitate
 * the user's own files, markdown indentation and all, and holding them to
 * typographic rules would test the fixture instead of the site.
 */

import { describe, it, expect } from 'vitest';
import { translations } from '../src/i18n/astro';
import { scenariosTranslations } from '../src/i18n/locales/scenarios';

type Leaf = { path: string; value: string };

function collect(obj: unknown, path = ''): Leaf[] {
  if (typeof obj === 'string') return [{ path, value: obj }];
  if (typeof obj === 'number' || typeof obj === 'boolean') return [];
  if (Array.isArray(obj)) return obj.flatMap((v, i) => collect(v, `${path}[${i}]`));
  if (obj && typeof obj === 'object') {
    return Object.entries(obj as Record<string, unknown>).flatMap(([k, v]) =>
      collect(v, path ? `${path}.${k}` : k),
    );
  }
  return [];
}

const LOCALES = Object.keys(translations).filter((l) => l !== 'en') as Array<keyof typeof translations>;

const FULL_WIDTH_LOCALES = ['zh', 'zh-tw', 'ja'];
const NO_INNER_SPACE_LOCALES = ['zh', 'zh-tw', 'ja', 'ko'];
const LATIN_SPACE_LOCALES = ['zh', 'zh-tw', 'ja', 'ko'];

/** Rendered scenario copy — not the sample note bodies. */
function scenarioCopy(locale: string): Leaf[] {
  const bundle = scenariosTranslations[locale as keyof typeof scenariosTranslations];
  if (!bundle) return [];
  const out: Leaf[] = [];
  for (const s of bundle.scenarios) {
    const p = `scenarios.${s.id}`;
    out.push({ path: `${p}.label`, value: s.label });
    out.push({ path: `${p}.sourceNoteContext`, value: s.sourceNoteContext });
    out.push({ path: `${p}.chatQuestion`, value: s.chatQuestion });
    out.push({ path: `${p}.chatAnswerLead`, value: s.chatAnswerLead.text });
    out.push({ path: `${p}.chatAnswerDetail`, value: s.chatAnswerDetail });
    s.generatedPages.forEach((page, i) => {
      out.push({ path: `${p}.page[${i}].title`, value: page.title });
      out.push({ path: `${p}.page[${i}].summary`, value: page.summary });
      out.push({ path: `${p}.page[${i}].tags`, value: page.tags.join(' ') });
    });
  }
  return out;
}

function copyStrings(locale: string): Leaf[] {
  return [...collect(translations[locale as keyof typeof translations]), ...scenarioCopy(locale)];
}

function report(hits: Leaf[]): string {
  return hits.map(({ path, value }) => ` — ${path}: ${value}`).join('\n');
}

// ---------------------------------------------------------------------------
// 1. CJK punctuation
// ---------------------------------------------------------------------------

describe('localization — CJK sentence marks are full width', () => {
  const ASCII_MARK =
    /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff][,;]|[,;][\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]|[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff][!?]|[!?][\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]|[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]\.(?![a-zA-Z0-9])|\.(?=[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff])/;

  it.each(FULL_WIDTH_LOCALES)('locale "%s" uses full-width ，。；！？', (locale) => {
    const bad = copyStrings(locale).filter(({ value }) => ASCII_MARK.test(value));
    expect(bad.length, `ASCII sentence marks next to CJK:\n${report(bad)}`).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// 2. CJK / Latin spacing and no spaces between ideographs
// ---------------------------------------------------------------------------

describe('localization — CJK and Latin typography', () => {
  const DOUBLE_SPACED_CJK =
    /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff] {2,}[^ ]| {2,}[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/;

  it.each(NO_INNER_SPACE_LOCALES)('locale "%s" does not space out adjacent ideographs', (locale) => {
    const bad = copyStrings(locale).filter(({ value }) => DOUBLE_SPACED_CJK.test(value));
    expect(bad.length, report(bad)).toBe(0);
  });

  /**
   * Latin letters only — not digits. Number-plus-unit runs like "4-6周" or
   * "23:00后" are ordinary Chinese; "在vault里" is not.
   */
  const TIGHT_LATIN =
    /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff][A-Za-z]|[A-Za-z][\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/;

  it.each(LATIN_SPACE_LOCALES)('locale "%s" separates Latin words from CJK with a space', (locale) => {
    const bad = copyStrings(locale).filter(({ value }) => {
      // [[token]] renders as bold wiki-link text, so drop it rather than
      // substituting a placeholder that would invent a Latin/CJK boundary.
      const stripped = value.replace(/\[\[[^\]]+\]\]/g, '').replace(/<[^>]+>/g, '');
      return TIGHT_LATIN.test(stripped);
    });
    expect(bad.length, `missing space between CJK and Latin:\n${report(bad)}`).toBe(0);
  });
});

// ---------------------------------------------------------------------------
// 3. Register consistency
// ---------------------------------------------------------------------------

const REGISTER_RULES: Array<{ locale: string; banned: RegExp; why: string }> = [
  // Only mid-sentence capitalised forms. Sentence-initial "Sie kann ergänzen"
  // is the pronoun for die KI, and "Ihren Ausgangspunkt" opens a sentence about
  // the software — both legitimate. A capital in the middle of a sentence can
  // only be formal address.
  { locale: 'de', banned: /[a-zäöüß,]\s+(Sie|Ihnen|Ihrem|Ihren|Ihre)\b/, why: 'de addresses the reader with du' },
  { locale: 'fr', banned: /(^|[\s«“])(tu|ton|ta|tes|toi)\b/i, why: 'fr addresses the reader with vous' },
  { locale: 'es', banned: /(^|[\s«“])(usted|vosotros|vosotras|vos)\b/i, why: 'es addresses the reader with tú' },
  { locale: 'pt', banned: /(^|[\s“])(tu|teu|tua|teus|tuas)\b/i, why: 'pt-BR addresses the reader with você' },
  { locale: 'it', banned: /(^|[\s«“])(Lei|Ella|Loro)\b/, why: 'it addresses the reader with tu' },
  { locale: 'ru', banned: /(^|[\s«])(ты|тебя|тебе|твой|твоя|твоё|твои)\b/i, why: 'ru addresses the reader with вы' },
  { locale: 'ko', banned: /당신/, why: 'ko never uses 당신' },
  { locale: 'ja', banned: /させていただ/, why: 'ja avoids させていただきます padding' },
];

describe('localization — one register per locale', () => {
  for (const { locale, banned, why } of REGISTER_RULES) {
    it(`locale "${locale}" holds its register — ${why}`, () => {
      const hits = copyStrings(locale).filter(({ value }) => banned.test(value));
      expect(hits.length, report(hits)).toBe(0);
    });
  }
});

// ---------------------------------------------------------------------------
// 4. Calques — the shared mistakes from LOCALIZATION.md §1
// ---------------------------------------------------------------------------

const CALQUES: Array<{ locale: string; pattern: RegExp; note: string }> = [
  // Note: 摄入 is NOT on this list. It reads like a calorie word, but it is the
  // term the plugin's own Chinese UI uses (71 occurrences in the plugin's
  // src/texts/zh.ts) and the blog has used it 95 times. Matching the product
  // beats choosing a better word — the reader meets this noun in the settings
  // panel, so the site must not rename it.
  { locale: 'zh', pattern: /分类法|分类学/, note: 'taxonomy as jargon — say 分类' },
  { locale: 'zh-tw', pattern: /分類法|分類學/, note: 'taxonomy as jargon' },
  { locale: 'ja', pattern: /タクソノミー/, note: 'taxonomy calque' },
  { locale: 'ja', pattern: /することができます/, note: 'keigo padding — write 〜できます' },
  { locale: 'ko', pattern: /탁소노미|택소노미/, note: 'taxonomy calque' },
  { locale: 'de', pattern: /Taxonomie/, note: 'taxonomy calque' },
  { locale: 'es', pattern: /taxonom[ií]a/i, note: 'taxonomy calque' },
  { locale: 'fr', pattern: /taxonomie/i, note: 'taxonomy calque' },
  { locale: 'pt', pattern: /taxonomia/i, note: 'taxonomy calque' },
  { locale: 'it', pattern: /tassonomia/i, note: 'taxonomy calque' },
  { locale: 'ru', pattern: /таксономи/i, note: 'taxonomy calque' },
];

describe('localization — no calqued jargon', () => {
  for (const { locale, pattern, note } of CALQUES) {
    it(`locale "${locale}" — ${note}`, () => {
      const hits = copyStrings(locale).filter(({ value }) => pattern.test(value));
      expect(hits.length, report(hits)).toBe(0);
    });
  }
});

// ---------------------------------------------------------------------------
// 5. Untranslated English left in a locale
// ---------------------------------------------------------------------------

const IDENTICAL_ALLOWED = [
  'Karpathy LLM Wiki',
  'Ingest single source',
  'Multi-File Ingest',
  'Render the configured LLM Wiki graph',
  'Web Clipper',
  'Dataview',
  'Obsidian',
  'GitHub',
  'Apache-2.0',
  'Ollama',
  'LM Studio',
  'mineru.net',
  'Cmd+P',
  'Ctrl+P',
  'Markdown',
];

describe('localization — no English sentences left in a locale file', () => {
  const enLeaves = new Map(collect(translations.en).map((l) => [l.path, l.value]));

  it.each(LOCALES)('locale "%s" has no copy identical to the English baseline', (locale) => {
    const suspects: Leaf[] = [];
    for (const leaf of collect(translations[locale as keyof typeof translations])) {
      const en = enLeaves.get(leaf.path);
      if (!en || en !== leaf.value) continue;
      if (leaf.value.length < 24) continue;
      if (IDENTICAL_ALLOWED.some((a) => leaf.value.includes(a))) continue;
      suspects.push(leaf);
    }
    expect(suspects.length, `identical to en:\n${report(suspects)}`).toBe(0);
  });
});
