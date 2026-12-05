---
title: "Getting Started (3): Introducing Karpathy LLM Wiki"
description: "It reads a note, writes the pages that note implies, and answers questions with the sentence it came from. The whole loop, plus the things the plugin deliberately does not do."
date: 2026-04-27
tags: ["getting-started"]
related: ["obsidian-basics", "first-100-pages", "why-llm-wiki-for-obsidian-users", "modular-architecture"]
series: "getting-started"
---

## What it is

You already write the notes. This plugin reads them, finds the people, projects and ideas inside, and writes a wiki on top: one page per thing, linked to the pages it belongs with.

Then you ask questions. The answer arrives with the sentence it came from, so you can go and read that sentence.

That is the whole product. The rest of this post is detail, and the detail is where most note plugins stop.

## Where the idea came from

Andrej Karpathy published [the idea](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f) on 4 April 2026: treat notes as raw material and let a model do the architecture work — read what you wrote, decide what deserves a page, write it, link it.

The reason this is a plugin rather than a habit is that the habit does not survive. At fifty notes you can hold the structure in your head. At five hundred you cannot, so you stop linking, and the vault turns into a folder of files you occasionally search.

## Three folders, and what each one is for

Your notes stay where they are. The plugin writes in one place.

- **`wiki/sources/`** — one summary page per ingested note, with a link back to the original.
- **`wiki/entities/` and `wiki/concepts/`** — one page per person, project, tool or idea, and the links between them.
- **`wiki/index.md` and `wiki/log.md`** — the table of contents, and a record of what each run touched.

There is a fourth folder, `schema/`, holding the field definitions the model uses to keep pages consistent between runs. You will look at it about once.

## What you actually do

Ingest: pick a note anywhere in the vault. `Cmd+P` → Ingest single source. The model reads it, extracts what is in it, writes the pages and links them.

Query: `Cmd+P` → Query wiki. Ask in your own words. The answer is assembled from your pages, and it cites them.

Lint: `Cmd+P` → Lint wiki finds duplicates, dead links, empty pages and orphans. Smart Fix All proposes the repairs. You approve them.

## What it does not do

It does not edit your notes. It does not replace Obsidian's search, and it will not think for you — it organises what you already thought.

It also does not rescue a small model. A 7B model running locally produces thin pages with obvious gaps, and you will see it by the tenth one. The tool is not the bottleneck; the model is.

And it costs money on the provider side. The first pass over a large vault is the expensive one, and the cost depends on how much you have written. The [FAQ](/#faq) has the range.

## Licence, source, and where your notes go

Apache-2.0, source on [GitHub](https://github.com/green-dalii/obsidian-llm-wiki). Your notes stay in the vault. During an ingest or a query, the text goes to the model provider you configured, and nowhere else.

> **Update (July 2026).** The licence moved from MIT to Apache-2.0 + DCO. The plugin in your vault did not change. [What actually changed, and why](/blog/posts/license-apache-2/).
