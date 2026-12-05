---
title: "Inside the System (1): From 3,000 Lines to 305"
description: "v1.0.0 was one main.ts doing prompts, pages, links and lint. v1.2.0 split it into nine modules and a 305-line entry point."
date: 2026-05-20
tags: ["internals"]
related: ["introducing-llm-wiki", "schema-layer-deep-dive", "faster-ingestion"]
series: "inside-the-system"
---

The plugin used to be a single file. `main.ts`, nearly 3,000 lines, and inside it four things: multi-page generation, structured JSON prompts, bidirectional links, the Lint system.

It worked. That belongs before the criticism, because the monolith was not a mistake at the time. The first release had four features, and they all needed the same reader and the same writer.

What it could not take was a fifth. Adding anything meant finding the place in three thousand lines where the new thing belonged, next to the four things already tangled around it.

## Nine modules and a 305-line entry point

v1.2.0 extracted nine focused modules. `main.ts` came down to 305 lines, a 90% reduction. These are the ones you meet while using the plugin:

- Ingestion Engine: pulls entities and concepts out of source notes.
- Query Engine: streaming ChatGPT-style dialog with Markdown rendering.
- Lint System: finds duplicates, dead links, orphans and empty pages.
- Auto-Maintenance: file watcher, periodic lint, startup health check.
- Settings UI: the step-by-step configuration flow.
- Page Factory: writes entity, concept and summary pages.
- LLM Clients: one interface over Anthropic, OpenAI, Gemini and the rest.

## What a module boundary buys

Each module does one thing and says how it does it, so it can be tested without standing up the plugin. That is the whole return on the refactor, and it paid out during v1.7.x.

## Query needed a second design

The conversational query panel never quite fitted the rest of the plugin, because it is not a batch job. Answers stream in and render as Markdown while the model is still writing. Conversations keep their history across turns. Wiki-links sit inside the answer as breadcrumbs, so you can leave the answer and land on the page behind it. A conversation worth keeping becomes a page through Save to Wiki.

The wiki became something you could ask.

The code is on [GitHub](https://github.com/green-dalii/obsidian-llm-wiki).
