---
title: "Inside the System (3): The 200,000 Characters That Made Ingestion Slow"
description: "v1.12.0 stopped sending the whole page list along with every extraction. What left the prompt, and what the timings look like at ten thousand pages."
date: 2026-05-22
tags: ["internals"]
related: ["modular-architecture", "choosing-models", "auto-maintenance", "v123-graph-engine-ai-sdk"]
series: "inside-the-system"
---

Ten thousand pages is where ingestion stopped being something you could watch. At 500 pages you did not notice the wait. At 10,000 the same file took five to ten minutes, and every page you added made the next one slower.

The cause was one block of the prompt. Extraction was handed the full list of existing wiki pages, up to 200,000 characters, so every call carried the whole wiki whether the note had anything to do with most of it or not.

## The prompt was carrying the wiki

The list had a job. The model used it to decide whether a name it had just extracted already had a page, and at 500 pages that works.

At 10,000 it is a 200K-character appendix taped to every extraction. The model reads it again on the next note. And the one after that.

## Matching without the model

v1.12.0 removed the list from the extraction prompt. The replacement runs after extraction, inside the plugin: a programmatic matcher that compares each extracted name against existing pages by slug and alias. Zero LLM cost, and nothing in it grows with the number of pages the model has to read.

| Metric | Before | After | Improvement |
|--------|--------|-------|-------------|
| Prompt size | ~200K chars | ~10K chars | 95% reduction |
| Ingestion speed | 30-90s | 5-15s | ~80% faster |
| 10K-page wiki | 5-10 min | 5-15s | Independent of wiki size |

## Four more changes in the same release

- Dynamic batch limits: 2-5 batches for short sources, 8-15 for long ones.
- Short-content downgrade: anything under 20K characters is capped, so the model stops digging where there is nothing to find.
- Convergence detection: extraction stops early when batches stop producing.
- Silent slug operations: about 30,000 lines of debug output, gone.

## Same speed at ten thousand pages

A 10,000-page wiki now processes each file at the speed of a 500-page one. Size stopped being a cost you paid again on every ingest.

That was the point. The plugin should not get worse the more you write. The code is on [GitHub](https://github.com/green-dalii/obsidian-llm-wiki).
