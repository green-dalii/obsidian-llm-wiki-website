---
title: "Getting Started (4): Start With Three Articles, Not a Vault"
description: "From an empty vault to a hundred pages: install, pick two or three notes you know well, ingest, read the report, then ask a question."
date: 2026-04-28
tags: ["getting-started"]
related: ["introducing-llm-wiki", "obsidian-basics", "schema-layer-deep-dive", "daily-knowledge-loop"]
series: "getting-started"
---

## Do not ingest the vault

Ingesting the whole vault on day one is the expensive pass, and it hands you two hundred pages you have no reason to open.

Pick two or three articles you know well. Ten pages you understand beat two hundred you do not, and you learn more from watching them grow.

## Point it at a model first

1. Install it from Community Plugins.
2. Open Settings → Karpathy LLM Wiki.
3. Pick a provider. DeepSeek V4-Flash is the best start.
4. Enter your API key, click Fetch Models, select a model.
5. Click Test Connection. Green "LLM Ready" means it worked.
6. Click Save Settings.

## One note, one command

Any note, anywhere: a blog post, article summary, research notes. The plugin reads it where it lies.

Open it, press `Cmd+P`, run "Ingest current file", or click the sticker icon in the left ribbon. A typical article takes 5 to 15 seconds.

The Ingestion Report lists entities extracted, pages created, links established.

## Read the folder, then ask

`wiki/` holds `entities/`, `concepts/`, `sources/`, `index.md`, `log.md`. Open a few pages and look at the `[[wiki-links]]`. Graph View shows them beside your own notes.

`Cmd+P` → "Query wiki". Ask about it in your own words; the answer comes from your notes, not the internet.

## Before you scale up

Start cheap and move up only if pages come out thin. When Lint reports missing aliases, run Complete Aliases. `wiki/log.md` records every operation; that is where to look when a page came out wrong. Source is on [GitHub](https://github.com/green-dalii/obsidian-llm-wiki).
