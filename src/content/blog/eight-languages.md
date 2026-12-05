---
title: "Maintenance (2): Eight Languages and the Strings That Stayed English"
description: "v1.8.0 took the interface from two languages to eight, 269 fields each. What got translated, what deliberately did not, and the pipeline that carries fourteen."
date: 2026-05-10
tags: ["getting-started"]
related: ["multilingual-wiki", "introducing-llm-wiki"]
series: "maintenance"
---

The plugin shipped in English and Chinese. By v1.8.0 it shipped in eight: EN, ZH, JA, KO, DE, FR, ES, PT.

That is 269 fields per language, more than two thousand translations in total. None of them came out of a translation tool.

> **Update (v1.32.0).** The list did not stop at eight. Dutch, Polish and Thai joined in v1.32.0, alongside Traditional Chinese, Italian and Russian, for fourteen in the interface and fourteen in the wiki output. The pipeline described below is unchanged — which is the point of describing a pipeline rather than a count.

## Two rules, two thousand translations

Natural phrasing first. "Add to Obsidian" is not a literal phrase in most languages. It has to describe the action the way a user of that language would describe it.

Then the exception. Commands stay in English: Ingest, Query, Lint, Smart Fix All. Those are the strings that appear in Obsidian's command palette.

## What shipped with the strings

- Six new language files, 269+ fields each.
- Dynamic download badges, reading live download counts from Obsidian.
- A language switcher that offers every language in every interface.

## The pipeline outlived the count

Eight turned into fourteen. What dates is the number. The work per locale is the same as it was in v1.8.0.

After v1.8.0 the attention moved to performance and reliability. The largest item there was the extraction prompt rearchitecture in v1.12.0.

The code is on [GitHub](https://github.com/green-dalii/obsidian-llm-wiki).
