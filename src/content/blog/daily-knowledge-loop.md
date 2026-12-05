---
title: "Workflow Guide (2): An Hour a Day, and the Wiki Grows Itself"
description: "Four short passes, one weekly repair, and a vault that reaches 800 pages in six months. What each pass costs and what it actually produces."
date: 2026-05-26
tags: ["guides"]
series: "workflow-guides"
related: ["web-clipper-workflow", "auto-maintenance", "query-to-wiki-feedback", "introducing-llm-wiki"]
---

An hour of reading on Monday leaves nothing in the vault by Friday. The only record of it is browser history.

Your memory is fine. The article had nowhere to go: no note sat next to it, no page would have linked it, nothing would have asked about it later. So it faded in a few hours.

The loop below gives reading somewhere to land. Four passes: five to ten minutes in the morning, ten to fifteen at midday, ten to fifteen again in the afternoon and evening. The day totals under an hour.

## Morning: collect, do not process

The rule is harder to keep than it sounds. Do not organise. Do not summarise. Do not decide what matters yet. Capture and judgement compete for the same attention, and doing both at once is how a morning read becomes an hour of filing.

Three capture routes, depending on how much time you have.

The official Obsidian Web Clipper extension saves a full page in one click, into whatever folder you pointed it at. `Clippings/` and `Inbox/` are the usual choices, and five seconds is the whole cost.

If you do not have time to clip, write a quick note instead: a title, the URL, two or three sentences on why it was interesting. The model can work with that. A partial note beats a missing one.

If you already use Raindrop or Instapaper, batch-export the week's highlights into Obsidian. Some people run Readwise into the vault so highlights arrive on their own and get ingested on the same schedule.

Two to five sources a morning. Consistency is the point, not volume: collect twenty and you will skip ingest, collect three and you will actually process them.

## Midday: turn the folder into pages

`Cmd+P` → "Ingest from folder", pointed at the morning's folder. The plugin reads every new file, sends it to your configured provider, and writes entity pages, concept pages and bidirectional links under `wiki/`.

Before you run it, look at Settings → Granularity. Fine makes many small entity pages for people, methods and technologies, which suits research-heavy reading. Standard balances page count against depth and handles most articles: one article, five to ten pages. Coarse produces fewer, broader pages for overview articles or a subject you are new to.

Then read the report. It lists entities extracted, pages created, links established, and any errors or warnings. Thirty seconds, and it is the only account of what the wiki just learned. If a key concept is missing, add detail to the source note and ingest it again.

Missed a few days? Ingest the whole accumulated folder at once. Sources are processed in sequence and deduplicated against existing pages. Standard granularity on DeepSeek V4-Flash, at $0.14 per million tokens, runs about $0.01–0.02 an article, so ten articles is pocket change.

Ingest and query do not need the same provider. DeepSeek V4-Flash handles ingest, where low cost and a large context matter; Claude Sonnet 4.6 produces better synthesis for query. Configure them separately under Settings → Provider Selection. Total daily cost lands around $0.10–0.20.

## Afternoon: ten minutes in the graph

Ingest creates structure. Nothing reads it yet. Without an afternoon pass the wiki fills with pages you never open.

Open the global Graph View with `Cmd+G` and look for the bright dots, which are the pages from the midday ingest. Click one, read it, follow a `[[wiki-link]]`, and repeat. Five to ten minutes of that takes you through pages you did not know existed.

The backlinks panel is faster. Open a recently ingested source page, scroll to its backlinks, and you get every wiki page that references it: the shortest read on how well the model connected the new material. Sparse backlinks usually mean the source did not connect deeply enough, and a Fine re-ingest is worth trying.

Clicking four links from Transfer Learning can land you on Fine-tuning, Pre-trained Models and Domain Adaptation, all from one article you clipped that morning.

Then search. `Cmd+Shift+F` for a term from your morning reading will surface older notes on the same concept, and linking those by hand is the one place your context enters the graph.

Once a week, drop the week's new pages onto a canvas and draw a few connections yourself. It catches relationships the extraction missed, and it is the only view where you decide the geometry.

## Evening: ask, and keep the answer

By evening the day's sources are processed, so a query is a test of whether the wiki holds anything.

Three questions that work:

- "What did I learn today about [topic]?" turns the day's ingestion into an overview.
- "How does today's reading connect to what I already know?" forces a cross-reference against the whole wiki.
- "What does my current knowledge leave unanswered?" writes tomorrow's reading list.

When an answer is worth keeping, Save to Wiki turns it into a page that later queries can cite. That is the feedback loop: the synthesis becomes source material.

A quick lint closes the day. `Cmd+P` → "Lint wiki" lists duplicates, dead links, orphans and empty pages. At daily volumes there is rarely anything to fix. When there is, Smart Fix All resolves it in causality order.

A daily note with a "Today's Wiki additions" line and one or two sentences about what you learned leaves a readable journal next to the machine-built wiki.

## Once a week, thirty minutes

Daily lint keeps the count down. Issues still accumulate, and one weekly pass clears them.

Run Smart Fix All once. It processes duplicates, dead links, orphans, empty pages and missing aliases in causality order, and a wiki of 100–300 pages takes under 30 seconds.

Then review the empty pages. They usually come from an entity the model extracted with too little source material behind it to write a page. Add content or delete the page. Neither harms the system, but empty pages clutter search results and the graph.

Next, look for islands. A healthy wiki is connected. Unconnected clusters mean two areas of interest have no bridging source, and the fix is to write the article that connects them.

At fifty pages, turn on Auto-Maintenance in Settings and let the plugin watch for new files, lint on a configurable interval, and check wiki health at startup. Manual maintenance stops being reliable somewhere around there.

## By month six you have 800 pages

Week one: 15 to 30 pages, one small cluster around whatever you read most.

Month one: 100 to 200 pages. Several clusters, and the first links between topics, because the model keeps seeing the same concepts in different sources.

Month three: 400 to 600. The clusters merge. Query answers get longer and better sourced, and saved answers start feeding later queries.

Month six: 800+ pages. The wiki covers the subjects you actually follow, and query answers start to rival a domain expert. Total time spent is about 90 hours, still under an hour a day.

Two weeks in, the page count passes most people's entire note collection. What matters is smaller than that: on Friday, you can still find Monday's argument.

The capture half of this loop has its own guide: [Web Clipper to wiki](/blog/posts/web-clipper-workflow). Source and issue tracker are on [GitHub](https://github.com/green-dalii/obsidian-llm-wiki).
