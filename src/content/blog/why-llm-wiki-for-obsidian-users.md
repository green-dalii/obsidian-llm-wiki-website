---
title: "Getting Started (2): At Five Hundred Notes, the Links Stop"
description: "Page decisions, links to things you forgot, notes that quietly went stale. What the plugin takes off your hands, and what it still needs from you."
date: 2026-04-26
tags: ["getting-started"]
series: "getting-started"
related: ["obsidian-basics", "introducing-llm-wiki", "first-100-pages"]
---

## At fifty notes you know every file

Fifty notes is not a system. It is a pile you can see the bottom of. You know which file holds the quote. You know what you called the project page, and the `[[links]]` you type land on pages that exist.

At five hundred you do not. Notes from six months ago contain ideas you have since rediscovered and written down again under another name. A link points at a page renamed in March. Some notes carry no links and no tags: they are in the vault and not in your head, and for practical purposes that is the same as not being there.

The cost of the connections grows faster than the value of the notes. That is arithmetic. Every note adds more possible links than you have time to draw, and the ones you skip are the ones you would have wanted. At some point keeping the vault costs more than the notes are worth.

Most people open a new vault and start clean. The cycle runs every six to twelve months, and everything from the last round stays behind.

## Deciding what deserves a page is work

"Transformer Architecture" gets its own note. Does "Attention Mechanism" share it? Each call is small, and there are hundreds, and the energy runs out before the vault does. So the call is skipped and the connection goes unmade.

Linking is the same job with a worse edge. You cannot link to a concept you have forgotten exists. The mechanical part is easy: type the brackets, check the page exists, keep the text descriptive. Easy is not the same as free, and none of it makes the thinking better. The cost is in the deciding, not the typing.

Staleness arrives a year late. A note from last spring says GPT-4 is the frontier. Nothing in it is wrong, it is just dated, and finding out means re-reading it. Nobody re-reads five hundred notes, so the stale pages sit there looking exactly like the current ones.

## What the plugin does with a note

Notes stay wherever you keep them. Put the cursor in one, run `Cmd+P` → "Ingest single source", and the plugin sends that file to the model. It comes back with the people, projects, theories and terms it found and writes a page for each one under `wiki/entities/` and `wiki/concepts/`. The model decides what deserves a page, not you, and it is good at that because it reads the text for meaning.

The pages arrive linked. Each one gets `[[bidirectional links]]` to the related pages, made on meaning rather than keyword overlap, and each new page's backlinks section lists every source that mentions it. That accuracy sounds like marketing until you watch it run on your own note. Links that would take an afternoon to draw by hand arrive in seconds.

Run ingest on a new source and the model updates what is already there. It adds the connections it missed, flags contradictions between sources, and keeps the index current. A new source says GPT-5.5, your page on large language models still says GPT-4, and the re-ingest adds an update note or reconciles the two. You do not re-read old notes to keep them accurate.

## Fifteen seconds, three pages

You find an article on retrieval-augmented generation and copy the useful parts into a new note, wherever your reading notes live. Two or three minutes.

Then `Cmd+P`, "Ingest single source", pick the note, Enter. The plugin sends it to the configured model, which extracts entities, writes pages and builds links.

Fifteen seconds.

Pages for Retrieval-Augmented Generation, Dense Passage Retrieval and Hybrid Search exist, linked to each other and to whatever older pages touch the same ground. Open Graph View and three new nodes are already connected to the rest.

## It writes files Obsidian already reads

The output is plain Markdown in a `wiki/` folder. Open the pages, rename them, edit them by hand, delete the ones the model got wrong. Nothing is locked in a database.

They use the same `[[wikilinks]]` as your own notes, so they appear in Graph View next to the notes you wrote. It is a community plugin, and it runs alongside Dataview, Templater and Kanban. A wrong link you fix. An unwanted page you delete.

## You need a provider, and it costs money

Ingestion and query both send text to a model provider with API access. You can use different providers for each.

- DeepSeek. Best price to performance, V4-Flash at $0.14 per million tokens, and the recommended choice for daily ingestion.
- OpenAI, GPT-5 series. Good quality at a higher cost, worth it when query accuracy matters most.
- Anthropic, Claude. Strong on query and on complex reasoning. Sonnet 4.6 holds a workable balance of quality and cost for that job.
- Gemini. Fast output. Gemini-3.5-Flash writes about four times faster than GPT-5.5, which matters for batch ingestion.
- Ollama. Models on your own machine, so no data leaves it. Context windows of 8K to 128K are enough for query and tight for ingestion.

A common split: DeepSeek or Gemini to ingest, Claude to answer.

## You write, it files, you ask

What changes is one job. Before: "I write. I link. I organise. The structure is my responsibility." After: "I write. The AI organises. I query."

Your half does not get smaller. The model still needs good source material, and garbage in, garbage out still applies. What moves off your shoulders is the filing: page creation, link maintenance, index updates.

The effect on output is the part that compounds. You write more than you would have, because the friction of filing is gone, and notes that would have stayed fragments become pages. The distance from a raw thought to a wiki page is one command and fifteen seconds.

The full walkthrough from installation to first ingestion is in [Getting Started (3): Introducing Karpathy LLM Wiki](/blog/posts/introducing-llm-wiki). Source is on [GitHub](https://github.com/green-dalii/obsidian-llm-wiki).
