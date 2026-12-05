# ROADMAP — active plans

This file tracks **active and planned work** for the marketing site. It is a
planning document, not a changelog: shipped work is recorded in `CHANGELOG.md`
and in `git log`. An item is deleted from here once its phase is complete and its
outcome is written into the changelog entry.

Related documents:

- `AGENTS.md` — copywriting standard (Apple-tier), architecture rules, gate definition.
- `CHANGELOG.md` — the shipped per-version record (single source of truth for history).
- `docs/aesthetic-audit.md` — the audit behind this plan: findings, thesis, design system.
- `README.md` — what the site is, and how to build and deploy it.
- Plugin repo `/Users/greener/project/obsidian-llm-wiki` — upstream `CHANGELOG.md`
  is the authoritative source of what shipped.

---

## Active plan — aesthetic redesign (P0–P4)

**Status**: P0–P3 core shipped; four items deferred with reasons (see below)
**Opened**: 2026-10-30
**Thesis**: *the connected document* — dark is a workspace, light is paper.
**Baseline renders**: `/tmp/shots/before/` (regenerate:
`node scripts/visual-audit.mjs /tmp/shots/before dark`)
**Full audit and design spec**: `docs/aesthetic-audit.md`

The before score is 6.0/10 — competent and correct, but with no visual thesis.
Target 8.8–9.2 (Site of the Day range). The phases below are ordered because
P0 must land first: without a themeable token layer, P1–P2 would hardcode colour
a second time.

### P0 — foundation (correctness, not aesthetics)

- [x] Semantic token layer in `src/index.css`: `:root` (dark) +
      `:root[data-theme="light"]`, `@theme inline` utilities, legacy
      `--color-obsidian-*` aliases so no component breaks mid-migration
- [x] Theme mechanism, strategy A: `prefers-color-scheme` → **dark fallback** when
      the OS reports no preference; manual `Auto / Light / Dark` persisted in
      `localStorage`; blocking inline `<head>` script so there is no flash
- [x] `color-scheme` declared; `<meta name="theme-color">` follows the theme
- [x] Fonts: Instrument Serif (display) + Instrument Sans (UI), self-hosted;
      retire Outfit; explicit CJK stacks for `zh`, `zh-tw`, `ja`, `ko`
- [x] Fluid modular type scale (3 display tiers) and a spacing/width scale
      (`--section-major/std/tight`, one 12-column grid, header aligned to content)
- [x] Remove the inline `overflow-x: hidden` / `overflow: clip` hack (it violates
      this repo's own double-scrollbar rule and cannot be themed)
- [x] `prefers-reduced-motion` global guard; `.reveal` no-JS fallback
- [x] Tokenise the 71 hardcoded colour sites (keep `Install.astro`'s SVG dark —
      it is product imagery, and must be framed as such)

**Accept**: both schemes render with no flash at load; zero hardcoded colour
outside product imagery; CJK line-height correct; reduced-motion shows all content
statically; gate 4/4.

### P1 — visual language

- [x] Palette re-derivation for both schemes (dark = workspace, light = paper);
      no glow in light mode
- [x] Hairline + connector-node system replaces gradient borders and glows
- [~] Margin numerals — shipped in the Install steps (`01 02 03` set in the display face); section-wide numerals not yet, because they need a consistent gutter across 11 locale widths
- [x] Two-colour semantics: violet = derived, amber = source
- [x] Radius unification, surface/elevation model per scheme

**Accept**: accent appears ≤3× per viewport; hairlines are the dominant structure;
neither scheme is an inversion of the other.

### P2 — composition

- [x] Hero: asymmetric, copy anchored bottom-left, display serif at up to 5.4rem,
      the graph promoted from invisible particles to a visible hairline diagram
- [x] Comparison: connector spine that draws, before-list vs after-structure
- [x] Features: bento — one large marquee tile + supporting tiles
- [ ] Install: pinned sequence — **deferred**; a 3:1 to 5:3 rebalance and a margin numeral shipped instead, because pinning needs its own pass, mockup holds while steps scroll past
- [ ] Providers: grouped by deployment shape — **deferred**: the three group labels are new user-facing copy in 11 languages, which is a copy pass, not a design pass with hairline group rules
- [x] CTA: full-bleed, largest type on the site

**Accept**: no two adjacent sections share a composition; 12-column alignment
holds; no section taller than its content justifies.

### P3 — motion (first-class, not a finishing pass)

- [x] Motion tokens: two velocities (`fast` 120–180ms, `slow` 500–900ms), one
      easing family
- [x] Signature: the connector draw — the Comparison spine, scroll-linked. Currently the only instance; the hero diagram is a canvas field, not a drawn path
- [x] Hero line-by-line mask reveal (per line, not per word — the headline is two authored lines, so splitting further would have fought the line breaks)
- [x] Pointer-tracked spotlight on cards (CSS vars, rAF-throttled)
- [ ] Scroll-linked install sequence — **deferred** with the pinned layout (`animation-timeline: view()` with fallback)
- [x] Nav underline draw; theme-toggle circular clip-path wipe
- [ ] Astro view transitions (fade + 8px rise) — **deferred**; deferred to avoid a second navigation-behaviour change in the same pass

**Accept**: reduced-motion statically resolves everything; CLS 0; **no animation
library added** (CSS + one ~3KB `motion.ts`); 60fps on the hero.

### P4 — craft

- [x] Visible, themed focus rings; distinct hover state on every interactive element
- [x] Selection, scrollbar and grain theming per scheme
- [ ] OG image and favicon refresh to the new mark
- [ ] 404 page; print stylesheet

**Accept**: keyboard-only traversal fully visible; every interactive element has
both a hover and a focus state.

### Final — comparison record

- [ ] Regenerate `scripts/visual-audit.mjs` in both schemes
- [ ] Side-by-side before/after sheet, re-scored against §2.6 of the audit
- [ ] Hand over for the user's visual review

---

## Shipped

| Version | Outcome |
|---|---|
| `v1.33.0-web` | Jump sync over four MINORs (1.30–1.33): product-fact correctness pass (licence, versions, 14 languages, desktop-only FAQ, provider count, contributor attribution), native-graph narrative in the copy, three new FAQ entries and four chips in 11 locales, combined announcement + Inside the System (8) in EN/ZH, `src/data/product.ts` plus a drift guard. Followed in the same cycle by the voice pass (`VOICE.md`) — landing page, 20 older posts and all About pages rewritten across 11 locales — and then by the localization pass (`LOCALIZATION.md`): all ten non-EN locales rewritten as native copy, the 31 ZH posts smoothed, a `tests/localization.test.ts` guard, and three real defects fixed on the way (a dead command name, a 404 blog link in eight locales, and a gate typecheck that checked nothing). Decisions recorded in `CHANGELOG.md`. |
| `v1.29.0-web` | Jump sync from `v1.27.0-web`: retrieval story, PDF-ingest destinations, ChatGPT Plan, privacy-FAQ MinerU disclosure, combined v1.28+v1.29 post. Decisions recorded in `CHANGELOG.md`. |

---

## Decision log

| Date | Decision | Reason |
|---|---|---|
| 2026-10-30 | Theme strategy A: `prefers-color-scheme` with dark fallback | The OS already tracks day/night on modern platforms, so it *is* the day/night signal; a time-of-day rule would fight a user who wants light at night |
| 2026-10-30 | Light theme is designed as **paper**, not as an inversion | Inversion is what makes light themes look cheap; paper gives the theme a reason and fixes the physical model (shadow, not glow) |
| 2026-10-30 | Keep `Install.astro`'s SVG mockups dark in both schemes | They are product screenshots; a light-mode restyle would misrepresent the product. Framed as device chrome so they read as imagery |
| 2026-10-30 | No animation library | Static Astro + islands; GSAP would add ~33KB to animate one landing page, and performance is a scored criterion |
| 2026-10-30 | Retire Outfit for Instrument Serif + Instrument Sans | Outfit is the strongest "generated" signal at display sizes and has no optical range; the pair supports the document thesis at 45KB combined vs 41KB for Outfit alone |
| 2026-10-30 | Design system source is the evidence, not impression | Tokens, clamps, easings and composition were read and measured, then confirmed against 1440×900 renders |
| 2026-10-29 | Jump to `1.29.0-web`, one combined post | v1.28.0 never tracked; all four of its capabilities are opt-in, so a standalone post would be thin |
| 2026-10-29 | Retrieval goes on the existing conversational card, not a new card | A 9th card breaks the 4/8 breakpoint split and duplicates the conversational claim (`AGENTS.md` §4) |
| 2026-10-29 | +ChatGPT Plan, −Anthropic-Compatible in Providers | Codex OAuth is a distinct sign-in never documented on the site; the custom-Anthropic card is a config path already covered by the subtitle |
| 2026-10-29 | OpenCode stays off the providers grid | Aggregator overlap with OpenRouter; its real value is a reliability fix, which belongs in the post |
| 2026-10-29 | MinerU caveat goes in the privacy FAQ, not Trust | Trust items must be ≤ 12-word verifiable guarantees; a retention caveat is neither |
| 2026-10-29 | No retrieval measurement numbers on the landing page | r@10 deltas and intervals belong in internals posts (`AGENTS.md` rule #3) |
| 2026-12-04 | No version number in the hero foot rule | It said `v1.29` for four releases. A durable fact pair (platforms + licence) replaces it, and the value comes from `src/data/product.ts` |
| 2026-12-04 | Trust rewritten instead of deleted | Three of four items were either false ("notes are never read") or contradicted the privacy FAQ ("nothing leaves your machine"). Four verifiable behaviours survive; the MinerU caveat stays in the FAQ, which already owned it |
| 2026-12-04 | One combined announcement for 1.30–1.33 | Same call as 1.29: four per-version posts for one gap is noise. Themes, not version numbers |
| 2026-12-04 | Screenshot captured from a real vault, not the README asset | The README graph image predates v1.33 and shows the `index.md` hub the release exists to remove. Using it would have advertised the defect |
| 2026-12-04 | The graph screenshot was removed again, hours after it was added | A full-width graph on the landing page is decoration, not evidence: at 1112px it took the whole first screen of the Ecosystem section and pushed the six cards below the fold. The Graph View card already says the same thing in one sentence, and `VOICE.md` rule 8 says a page should admit a cost, not display a picture of itself. Asset, `figureAlt`/`figureCaption` keys and the `figure` block are gone from all 11 locales |
| 2026-12-04 | The voice is a file, not a rule in a document | `VOICE.md` names six measurable habits (symmetry, negation as personality, enumerative scaffolding, bold lead-ins, abstract nouns, uniform temperature) instead of banning words. Banning words would have produced a different set of AI tells, not a person |
| 2026-12-04 | Site stays at 11 locales | The plugin ships 14. Translating nl/pl/th properly is a release of its own; the count is stated as a product fact instead of faked with shallow translations |
| 2026-12-05 | Term is the plugin's, not the better word | 摄入 reads like a calorie word, and a reviewer changed the landing page to 导入 — then noticed the plugin's own Chinese UI says 摄入 71 times and the blog says it 95 times. A reader meets the noun in the settings panel, so the site follows the product and the guard annotation explains why the obvious fix is wrong |
| 2026-12-05 | The typecheck in the gate was a no-op | `tsc --noEmit` against a root tsconfig with `files: []` and project references checks nothing; it exited 0 against a locale file that had just lost a required key. Ten subagents independently reported "tsc passes" while it could not have failed. The gate now runs `tsc -p tsconfig.app.json`, and `"types"` gained `astro/client` so that project can resolve the virtual modules |
| 2026-12-05 | Locales without a blog index link to `/blog/` | The header, the footer and the about page built `/de/blog/`, `/ja/blog/` … for nine locales that have no such index — a 404 in the chrome of every page in eight languages. `src/i18n/routes.ts` now owns the mapping; zh-tw points at the Chinese posts, everyone else at EN. Creating nine blog indexes that would show English cards is the worse fix |
| 2026-12-05 | zh and zh-tw demo different material on purpose | zh was rewritten with Chinese-first sample notes (中医体质, Temu, 梁文锋); zh-tw kept the EN set (sleep science, Kahneman, Stripe). Parity tests require structure, not subjects. Porting either set to the other audience would replace material that reads as *theirs* with material that reads as a translation |
| 2026-12-05 | Localization is a standard plus a guard, like voice | `LOCALIZATION.md` names the seven tells; `tests/localization.test.ts` enforces the four that are mechanical (punctuation, spacing, register, a short calque list, untranslated leftovers). The other three need a reader, which is why the standard ends with three passes instead of a checklist |
| 2026-12-04 | Product facts get a test, not a checklist | The same four facts drifted twice in a row. `tests/product-facts.test.ts` fails the gate instead of asking review to notice |
