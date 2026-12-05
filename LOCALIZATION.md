# LOCALIZATION.md — writing a locale, not translating the English one

The site ships eleven locales. Ten of them were produced by translating
`src/i18n/locales/en.ts` sentence by sentence. They are complete, they are
grammatical, and they read as translations — the way a native speaker notices in
the first clause without being able to point at the reason.

This file is the standard for fixing that, and the checklist a reviewer runs
before a locale is called done. `VOICE.md` says what the site should say.
This file says how it should sound in a language other than English.

---

## 1. The finding: the same six mistakes, in ten languages

The audit behind this file looked for a specific signature — the same English
sentence shape surviving into every language at once. It found it. Six
constructions were carried over verbatim, each wrong in all ten locales and
right in none:

| EN in `en.ts` | What the locales did | Why a native would not write it |
|---|---|---|
| "Point it at a vault" | es *Dale un vault*, pt *Aponte para um vault*, it *Puntalo su un vault*, de *Richte es auf einen Vault aus*, ru *Укажите на хранилище*, ja *vault に入れておけば* | Every one is *point at* + *vault*. That idiom does not exist in any of these languages; making it mean a physical gesture is the tell. The claim is "it works in the folder your notes are already in" |
| "Bring your own AI" | es *Trae tu propia IA*, pt *Traga sua própria IA*, it *Porta la tua IA*, fr *Votre propre IA*, de *Bring deine eigene KI mit*, ja *AI を持ち込む* | An English vendor slogan (BYO). Rendered literally it sounds like carrying a machine into the room. The claim is "you choose the model" |
| "taxonomy" | es *taxonomía*, pt *taxonomia*, it *tassonomia*, fr *taxonomie*, de *Taxonomie*, zh *分类法* | A technical term for a classification system. Nobody filing notes says it. Every language has a plain word for "the system you already file things in" |
| "Fifty notes at once" | es *Cincuenta notas*, pt *Cinquenta notas*, it *Cinquanta note*, fr *Cinquante notes*, de *Fünfzig Notizen*, ja *50枚* | The thing being counted is **files**, not notes — the feature ingests a folder. The English is loose and the translations inherited the looseness, so six locales now describe a narrower feature than the one that exists |
| "What happens between choosing a note and asking a question" | es *Lo que pasa entre…*, pt *O que acontece entre…*, it *Cosa succede tra…*, de *Was zwischen … passiert*, ru *Что происходит между…* | A nominalised clause used as a headline — an English magazine habit. In German and Russian it produces a six-word genitive chain no editor would leave standing |
| "Nothing here needs a new plugin. What was needed was that the pages exist." | ja *要ったのは…ことだけです*, zh *需要的只是页面先存在* | The "what is needed is X" cleft, carried across as a cleft. Grammatical everywhere, idiomatic nowhere: the second sentence translates a rhetorical move instead of making it |

So the diagnosis is not vocabulary. It is **sentence architecture**. A locale
built from the English file inherits that file's clause order, its idioms, its
nominalisations and its rhetorical moves — and those are what make a reader
trust the page less without knowing why.

---

## 2. The rule

**Write the claim, not the sentence.**

1. Read the EN string and write down, in your own language, the one thing it
   asserts — a note to yourself, not copy.
2. Close the English. Do not look at it again while drafting.
3. Write the locale string from that note, the way you would say it out loud to
   someone who asked what the plugin does.
4. Compare. If your sentence has the same clause count, the same order and the
   same pivot word as the English, it is a translation — rewrite it.

The English file is a **brief**, not a source text. It says what the section
claims and how long the slot is. It does not say how the sentence goes.

A good locale file is therefore not parallel to `en.ts`. Sentence boundaries
may move, one English sentence may become two, and a clause may disappear when
the target language carries the meaning in the verb. Keep the *claims*, the
*counts* and the *length budget*; drop the syntax.

---

## 3. The seven tells

Run these over every string. Each one is a defect even when the sentence is
grammatical.

| # | Tell | Looks like | Fix |
|---|---|---|---|
| 1 | **Borrowed clause order** | ru *Укажите на хранилище*; de *Richte es auf einen Vault aus* | Rebuild the sentence around the target language's verb. If the verb needs a different subject, change the subject |
| 2 | **Literal idiom** | *bring your own AI*, *no empty shells*, *if you care*, *point it at* | Say what the user gets. If the idiom does not exist, write the plain sentence |
| 3 | **Calqued jargon** | *taxonomy*, *hub*, *pipeline* used as decoration | Use the word a user of the tool would use. Keep the technical term only where the term is the subject |
| 4 | **Register mixing** | fr *vous* and *tu* in one file; de *du* and *Sie*; ja *です・ます* and *だ*; ko *합니다* and *해요* | Pick one and hold it for the whole file |
| 5 | **Noun-stack headings** | *the implementation of X*, de *Die Umsetzung von X* | Headings are sentences or bare nouns, never genitive chains |
| 6 | **Imported punctuation** | ASCII `,` `.` inside Chinese or Japanese, English quotes in ja, missing space between CJK and Latin | See §6 |
| 7 | **Drifting terminology** | ingest = *导入* in one section, *收录* in the next | One concept, one word for the whole file — recorded in the file header (§5) |

---

## 4. Per-locale cards

The registers below are the ones the files **already use**. The job is to hold
them, not to change them.

### zh — 简体中文
- Address **你**, never 您. Register: 口语书面语 — how a competent person writes a
  README, not how a manual writes.
- Punctuation: full-width `，。：；？！` and `“”`. No ASCII punctuation next to Chinese
  characters. `——` for a dash, `…` for ellipsis.
- Spacing: one space between Chinese characters and Latin words or numbers
  ("AI 就不再改写", "14 种语言"). No space between two Chinese characters.
- Terminology is the product's, not yours: 摄入 for *ingest* is what the
  plugin's own Chinese UI says, so the site keeps it even though 导入 reads
  better in isolation — the reader meets the noun in the settings panel.
  分类 is the word for *taxonomy*; 分类法 is not. 自带模型 reads as "the plugin
  ships models" — say what happens instead. Prefer verbs to 名词化:
  *进行查询* → *查*, *进行维护* → *维护*.
- Rhythm: Chinese tolerates four-character phrases, but a string of them reads
  as advertising. Two clauses per sentence is usually enough.

### zh-tw — 繁體中文
- Everything in the zh card, plus Taiwan vocabulary — not a character conversion
  of 简体: 檔案 / 資料 / 設定 / 支援 / 專案 / 網路 / 品質 / 最佳化 / 使用者 / 預設 /
  載入.
- Punctuation: `「」` for quoted labels and titles, `，。：；？！` full width.
- A 简体 character left in the file is visible to any Taiwan reader; the parity
  test only samples them.

### ja — 日本語
- Address **です・ます体**, no honorific escalation beyond that. Headings may use
  体言止め; the body stays です・ます.
- Punctuation: `。、` full width, `「」` for quotes, no ASCII comma.
- Spacing: one space around Latin **words** ("vault のノート", "Multi-File Ingest
  が"); a digit before a Japanese counter takes no space (3分, 14言語, 50枚).
  Hold one rule, not two.
- Traps: 〜することができます (padding — write 〜できます), タクソノミー, literal
  「ポイントする」 for *point at*, 〜のは〜です clefts.
- Rhythm: a Japanese sentence ends on the verb. A sentence that ends on a noun
  imported from English ("〜の実装です") is the tell.

### ko — 한국어
- Address **합니다체** for body copy, headings as noun phrases or bare stems. Do
  not switch to 해요체 mid-file.
- Spacing: standard 띄어쓰기; one space around Latin words.
- Traps: 당신 (never), 번역투 such as ~에 대한 구현, ~를 통해 (~로), carried-over
  English passive. Korean prefers the active voice with an explicit subject.
- Rhythm: end on the verb; do not stack 하다-nouns (지원을 제공합니다 → 지원합니다).

### de — Deutsch
- Address **du**, consistently. The files do not capitalise Sie and must not
  start. Register: how a German developer tool's own documentation speaks.
- Punctuation: `„“` quotes, `–` en dash, `ß` where the word needs it.
- Traps: Taxonomie, nominal chains (*die Umsetzung der Funktion*), English
  marketing verbs (*empowern*, *unlocken*), *Bring deine eigene KI mit*.
  Long German sentences are legitimate; the defect is a sentence whose main verb
  arrives where the English one did.
- Compounds: good, but a 25-letter compound invented for the occasion is worse
  than two words.

### fr — Français
- Address **vous**, consistently. Written French for a technical product — no
  *tu*, and no *on* standing in for the reader.
- Punctuation: `«  »` with non-breaking spaces, space before `: ; ! ?`, `–`.
- Traps: taxonomie, *Votre propre IA*, *pointer sur*, English -ing clauses
  rendered as *en train de*.

### es — Español
- Address **tú**, consistently; neutral Spanish — no *vosotros*, no regionalisms
  that read as slang.
- Punctuation: `«»` or `“”` per file; opening `¿` and `¡` are mandatory.
- Traps: taxonomía, *Trae tu propia IA*, *Apunta a un vault*, *endpoint* is
  acceptable in a technical product, *punto de conexión* is not better.

### pt — Português (BR)
- Address **você**, consistently. Brazilian Portuguese, not pt-PT.
- Punctuation: `“”`, `—`.
- Traps: taxonomia, *Traga sua própria IA*, *Aponte para um vault*, English
  interface nouns left in English (*dropdown* → *lista suspensa*), English
  progressive rendered word for word.

### it — Italiano
- Address **tu**, consistently.
- Punctuation: `“”` or `«»` per file, `—`.
- Traps: tassonomia, *Porta la tua IA*, *Puntalo su*, and English abstract nouns
  with an Italian suffix bolted on (*ottimizzare l'esperienza*).

### ru — Русский
- Address **вы** lowercase, consistently (not Вы, not ты).
- Punctuation: `«…»` quotes, `—` em dash with spaces, `–` only in ranges.
- Traps: *Укажите на хранилище* (point at), калька with *является* (a copula
  crutch — Russian usually needs no verb there), stacked passive participles
  from English relative clauses, *бесшовный* (seamless — banned by `VOICE.md`).
- Rhythm: Russian tolerates long sentences, but the verb must come where a
  Russian verb comes.

---

## 5. Terminology: one word per concept

Drift here is what makes a site feel machine-assembled: one concept, named two
ways, three sections apart. Each locale file therefore **opens with a
`// Terminology:` comment** recording its decisions, and every string in the
file uses those words and no others.

Decide these, in every locale:

| Concept | Note |
|---|---|
| ingest | The action of turning a source into wiki pages. **Use the word the plugin's own UI in that language uses** — zh 摄入, zh-tw 攝入, ja 取り込み, de Ingest, it ingest — even when a purer word exists. The site may not rename a noun the reader meets in the settings panel |
| vault | Obsidian's own word. Keep it in Latin script in CJK locales; translate only if that locale's Obsidian UI translates it |
| wiki | Product noun, lower case, *wiki* everywhere |
| page | A generated wiki page — distinct from a note |
| note | The user's own file — distinct from a page |
| graph | Obsidian's graph view |
| backlink | Reverse link |
| query / ask | The user's question, and the act of asking |
| provider | An LLM vendor |
| reviewed / finalized | The protection state of a page |
| maintenance | The scheduled lint pass |
| hub | A page many others link to |

If a term has no natural equivalent, keep the English word rather than invent a
calque. *vault*, *wiki*, *Dataview*, *Web Clipper* and command names stay in
Latin script everywhere. A made-up native word is worse than an English one the
user has already seen in Obsidian's own UI.

---

## 6. Punctuation and spacing

| Locale | Sentence marks | Quotes | Dash | Space CJK↔Latin |
|---|---|---|---|---|
| en | `, . : ; ? !` | `“”` | `—` | n/a |
| zh | `，。：；？！` | `“”` | `——` | required |
| zh-tw | `，。：；？！` | `「」` | `——` | required |
| ja | `。、` | `「」` | `—` | required |
| ko | `. , ? !` half width | `“”` | `—` | required |
| de | `, . : ; ? !` | `„“` | `–` | n/a |
| fr | `. ,` + space before `: ; ! ?` | `« »` | `–` | n/a |
| es | `, . : ;` + `¿ ? ¡ !` | `«»` | `—` | n/a |
| pt | `, . : ; ? !` | `“”` | `—` | n/a |
| it | `, . : ; ? !` | `“”` | `—` | n/a |
| ru | `, . : ; ? !` | `«»` | `—` | n/a |

Numbers, currency and code stay as they are: `$0.05`, `Cmd+P`, `v1.33.0`,
`Ingest single source`.

---

## 7. Invariants — localisation does not change these

- **Keys.** Exactly the same key set as `en.ts`. TypeScript enforces the shape,
  the parity test enforces "no extras".
- **`<em>` tags** in `install.step*` — same words inside, same positions in the
  sentence. They render the emphasis.
- **`[[token]]` markers** in scenario `chatAnswerLead.text` — the component
  parses them into bold wiki links. At least one per scenario, never dropped.
- **Counts.** 6 scenarios, 9 FAQ items, 11 feature cards, 3 comparison rows,
  6 ecosystem cards, 4 trust items. A count is a claim; a locale that drops a
  card is wrong, not shorter.
- **Facts.** 14 interface languages and 14 wiki-output languages, $0.05–$0.50
  per ingest, Apache-2.0, desktop and mobile, mineru.net as the one exception.
  `tests/product-facts.test.ts` guards them — do not smooth them away.
- **Names** stay verbatim in English: `Karpathy LLM Wiki`, `Obsidian`,
  `Ingest single source`, `Multi-File Ingest`, `Query`, `Dataview`,
  `Web Clipper`, `Marp`, `Canvas`, `Git`.
- **Links and paths** in `about.astro` stay as they are.

---

## 8. The three passes

A locale is not done until all three pass.

1. **Read it aloud.** Stop at the first place your voice catches. That place is
   the defect; fix it and start again from the top.
2. **Cover the English.** Read only your locale. If you can hear which sentence
   came from which English sentence, it still is one.
3. **Say it to a friend.** Would you say this sentence, in this language, out
   loud, to someone who asked what the plugin does? If it sounds like a press
   release or a manual, rewrite it — the site is one person talking.

Then answer the `VOICE.md` question in your own language: **which sentence here
could only have been written by someone who has used this plugin?** Every
section should have one. A section with none is filler in any language.

---

## 9. Where the copy lives

| Surface | File |
|---|---|
| Landing page, every section | `src/i18n/locales/{locale}.ts` |
| Interactive demo (6 scenarios) | `src/i18n/locales/scenarios/{locale}.ts` |
| Page `<title>` and `<meta description>` | `src/pages/{locale}/index.astro` |
| About page prose and meta | `src/pages/{locale}/about.astro` |
| Blog index heading | `src/pages/{locale}/blog/index.astro` (zh and zh-tw only) |
| Long-form posts | `src/content/blog/*.md` (EN), `src/content/blog-zh/*.md` (ZH) |

Blog posts are written, not localised: only EN and ZH exist, so a ZH post is a
first-language text and is held to `VOICE.md`.
