---
title: "Workflow Guide (3): Turning Clipped Articles Into a Connected Wiki"
description: "Three clips, one ingest, 24 pages and 77 links. The clipper template, the folder, and the twenty seconds that turn a reading pile into a graph."
date: 2026-05-27
tags: ["guides"]
series: "workflow-guides"
related: ["chat-history-knowledge-base", "daily-knowledge-loop", "research-papers-workflow"]
---

A week of clipping left three articles in a folder and no reason to open it again: a transformer deep-dive, a foundation-model overview, a RAG tutorial. Full text, frontmatter, tags. Five seconds each.

Not one link between them.

That is what a web clipper does, and where it stops. Capture is cheap now, cheap enough that filing feels like learning, and collecting stops being a decision. Then the folder reaches 200 clips, searching it takes longer than googling the topic fresh, and every concept inside stays locked in its own file. A bookmark with tags is still a bookmark.

Obsidian Web Clipper handles the capture half. A template and one command handle the rest.

## Two settings and one template

Web Clipper is an official Obsidian plugin. Install it from the Community Plugins market, or as a browser extension. The extension is the one you will use daily.

Chrome, Firefox or Safari. Install it, click the extension icon, connect it to your vault, pick a target folder. `Clippings/` and `Inbox/` are what most people use; any folder works.

Then create a template with this frontmatter:

```yaml
---
title: "{{title}}"
url: "{{url}}"
date: "{{date}}"
domain: "{{domain}}"
tags:
  - "web-clip"
  - "{{firstTag}}"
---
{{content}}
```

`domain` is optional. LLM Wiki ignores it during ingestion, and it is the field you filter on six months later when you want to know where a claim came from.

Set the filename format to `{{date}} {{title}}` and the content format to full article HTML converted to Markdown. Date-prefixed filenames sort without further work, and the full text is the point: the model reads the entire file, so every section the clipper strips is material it cannot extract from. A template that drops the body gives you a page about a headline.

## Three articles, twenty-four pages

Say you clip three articles in a week.

The first is "Understanding Transformer Architectures", a technical deep-dive into self-attention, positional encodings and multi-head attention. The second is "What Are Foundation Models?", an overview of large-scale pre-trained models, transfer learning and emergent capabilities. The third is "A Practical Guide to RAG", a tutorial on retrieval-augmented generation, vector databases and chunking strategies.

Clip all three, run `Cmd+P` → "Ingest from folder", point at the folder. The model reads each file, extracts the entities, concepts and relationships it finds, and writes pages into `wiki/sources/`, `wiki/entities/` and `wiki/concepts/` with `[[bidirectional links]]` between them. New pages link back to pages that already exist, land in Graph View, and become searchable through Query.

The ingestion report comes back like this:

| Article | Entities Extracted | Pages Created | Links Established |
|---------|-------------------|---------------|-------------------|
| Transformer Architecture | 12 | 8 | 24 |
| Foundation Models | 8 | 6 | 18 |
| Practical RAG Guide | 15 | 10 | 35 |

Twenty-four pages and 77 links. Two or three minutes of clipping spread across the week, twenty seconds of ingest. Two of those steps are yours: clip, then run one command. The rest is the model working.

## Where the cross-article links come from

Open Graph View. Three clusters, one per article, with edges running between them. The edges are conceptual: a foundation model is built on transformer architecture, and RAG needs foundation models before it can do anything.

The Transformer Architecture entity page links to Self-Attention and Multi-Head Attention. Foundation Models links to Pre-training and Transfer Learning, and back to Transformer Architecture. RAG links to Vector Database, Chunking and Embeddings, and to Foundation Models, which it needs.

The detail worth checking: Graph View shows Chunking connected to Tokenization, and only one of the three articles ever uses the word "tokenization". A keyword search would never draw that edge. The model knows the two belong together.

## Clip all week, ingest on Sunday

The rhythm that survives a real week is daily clipping and weekly ingestion.

During the week, clip and keep reading. Do not stop to ingest. Do not worry about duplicates; the clipper adds the frontmatter, the files land in the folder, and the weekend pass deduplicates against what is already in the wiki, so pages do not multiply. Deduplication is what makes deferring safe.

On the weekend, run "Ingest from folder" once against the whole folder and read the report for extraction problems.

Two things get better this way. You process knowledge once a week instead of several times a day, and clips that share concepts meet the model in the same pass, which produces a denser graph than ingesting them one at a time.

## What actually improves extraction

The clipper will happily save a tweet, but under 800 words there is little to work with. A 200-word summary yields two or three pages. A 2,000-word deep-dive yields ten to fifteen. Depth beats volume.

Granularity is the other setting that matters. Standard creates a page for each distinct entity and concept without being aggressive about it, which suits a normal web article. Fine belongs on dense technical writing.

Then there is the clip itself. Navigation bars, cookie notices and comment threads all get saved with the article and all extract as noise. Thirty seconds of editing before ingest shows up in the result.

The last check is the source summary, which every ingested note gets in `wiki/sources/`. If it misses the article's main point, the extraction missed it too, and the fix belongs in the source note: add the missing paragraph, ingest it again.

## The whole loop, timed

| Step | Action | Tool | Time |
|------|--------|------|------|
| 1 | Clip article to your clippings folder | Obsidian Web Clipper | 5 seconds |
| 2 | Ingest the folder | LLM Wiki command | 15–30 seconds |
| 3 | Review ingestion report | LLM Wiki report | 30 seconds |
| 4 | Explore new pages | Obsidian Graph View | 5 minutes |
| 5 | Query across clipped knowledge | LLM Wiki Query | As needed |

About six minutes from clip to knowledge. A file in a folder becomes a node in the graph in under a minute of your attention.

Papers go through the same loop, which is the [next guide](/blog/posts/research-papers-workflow). Source and issue tracker are on [GitHub](https://github.com/green-dalii/obsidian-llm-wiki).
