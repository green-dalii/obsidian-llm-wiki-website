---
title: "What's New in v1.33 — Your Wiki Now Opens as a Graph"
description: "Four releases since v1.29. The wiki now opens in Obsidian's own graph, filtered and coloured by tag. Three languages joined. Long ingests stop dying on mobile. And answers that cannot support a claim now say so."
date: 2026-12-04
tags: ["announcement"]
related: ["v1290-minor-release", "native-graph-view", "query-engine-pipeline", "pdf-ingest-guide", "v1270-minor-release"]
---

## Four releases, one update

Since v1.29 the plugin has shipped four minor releases: **v1.30.0** (7 November), **v1.31.0** (13 November), **v1.32.0** (17 November) and **v1.33.0** (3 December). If you have the plugin installed, **Obsidian → Settings → Community plugins → Update** shows one button. Your existing wiki keeps working — none of these releases rewrites pages to gain a feature.

What follows is grouped by what you will notice, not by version number.

## The wiki opens in Obsidian's own graph

This is the one that changes how you show the plugin to someone.

Obsidian has always been able to draw your wiki: every `[[wiki-link]]` is a node and an edge. What it could not do was open that view **on the wiki**, so the ritual was always the same — open the graph, open its settings, type a path filter by hand, then close the settings panel without losing it.

Now there is a command: **Render the configured LLM Wiki graph**, in the command palette, and a book icon in the ribbon for the same thing. It reads your wiki folder from settings, filters the graph to it, and colours the nodes by tag — one colour per tag in your vocabulary, so the legend stays readable past ten tags.

Two decisions inside it are worth knowing, because they change what you see:

- **`index.md` is excluded.** In a graph whose node size is the link count, a page that links every other page becomes the biggest thing on screen, and every page acquires an edge to it. The picture becomes a star with the table of contents in the middle. So is `log.md`, which records what a run touched rather than what relates to what.
- **A group you coloured by hand is kept.** The command adds a legend; it does not overrule one.

The full rationale — the golden-angle colour wheel, the alpha value, and the three ways the same tag can be written — is in **[Inside the System (8): Why the wiki opens in Obsidian's own graph](/blog/posts/native-graph-view/)**.

## Fourteen languages

Dutch, Polish and Thai joined the interface and the wiki output in v1.32.0, which makes **fourteen** of each — and the two lists are independent: a Chinese wiki behind an English interface has always been a supported setup, and it still is.

The interesting part is what the guard found. A new test checks every language that is selectable against all four surfaces that render it — interface strings, page-section labels, source-page labels, index labels. It found three languages that were already selectable and already falling back to English for their index labels: Traditional Chinese, Italian and Russian. Fixed in the same release. A language you can choose that silently answers in English is worse than one you cannot choose.

## Long runs stop dying

Three separate failures shared one shape: the work was fine, and the transport killed it.

- **Ingest can stream.** A new setting — **Stream ingest calls**, in Advanced — takes `auto`, `always` or `never`. `auto` is the default and means "stream on mobile, buffer on desktop". Streaming is not faster; it is the difference between a long generation and a request killed by an idle timeout, which is the failure mobile users reported most.
- **A provider's real output ceiling is remembered.** The plugin used to guess 128,000 output tokens, get rejected by a smaller provider, and rediscover that inside every single note — twenty notes, twenty discoveries. The accepted value is now cached for the run, and the ceiling itself is resolved per call from five inputs, so the "max output tokens" setting can finally *raise* a value rather than only lower it.
- **Concurrency goes to 20.** The old ceiling of 5 was the only control a user had over how long a large ingest takes.

Two smaller fixes in the same area: the monthly periodic-lint schedule no longer crashes the renderer, and a failed query no longer leaves the chat panel refusing every later question until you reopen it.

## Answers that say what they cannot support

v1.30.0 rewrote what the query prompt is allowed to claim. The link rules were stated five times and the assertion rules were never stated at all — the wrong trade, because a formatting slip is visible and cheap, while an invented number is invisible and gets acted on.

Three clauses took their place: **exact values** (no rounding, no unit conversion, no substituting a similar fact, and "no page gives a value" instead of an estimate), **what counts as evidence** (a quoted passage is verbatim; everything else was condensed, so a value seen only in prose has to be reported as unquoted), and **three permitted ways to say the pages do not answer** — with one forbidden, because the assistant sees the retrieved pages, not the wiki, so "the Wiki does not contain this" is a claim it cannot support.

The same release put a **token ceiling on the answer context**. Twenty pages of 12,800 characters each is 256,000 characters, and local models default to a 4k–8k window — so the failure arrived as a provider error rather than as a plugin decision. The context is now fitted to 8,192 tokens before assembly, and the answer tells you how many pages it dropped. A thin answer can be read as a budget decision rather than a thin vault.

Two related changes in maintenance: a page that **moved** no longer reads as an **edited** note (the drift check gives a link-only change its own state, and the ingest log carries a `Moved pages` row naming the old and new address), and **Lint Wiki** finally reports hubs whose neighbourhood has crystallised into direct links. The report only suggests; nothing is untagged without you.

## Smaller things worth a line

- **The composer.** Send is now a 32px circle inside the field, with Save and Clear on their own row — three actions of different weight no longer look like peers.
- **The reports.** Every report modal now shares one skeleton: status, labelled numbers, a scrolling body, a pinned footer. Three defects fell out of building it: a header that claimed success above a list of lost items, a heading with nothing under it, and a tooltip that counted characters rather than width, so a 21-character Chinese label was cut with no tooltip.
- **A source note can opt out.** `sourceLemma: false` in a note's frontmatter turns off the source-lemma guarantee for that note — a fact on the file you own, not a hidden setting.
- **Gemini's catalogue** is read from the endpoint that actually answers it, so connection tests stop failing on a provider that works.
- **Copy buttons speak the interface language.** They used to say "Copied" in English in all fourteen.

## How to get it

- **Already installed?** **Obsidian → Settings → Community plugins → Update**. One click.
- **New?** **Obsidian → Settings → Community plugins → Browse → search "Karpathy LLM Wiki" → Enable**, or use the [Add to Obsidian](/) button on the home page.

Release notes for each version live on GitHub: [1.30.0](https://github.com/green-dalii/obsidian-llm-wiki/releases/tag/1.30.0), [1.31.0](https://github.com/green-dalii/obsidian-llm-wiki/releases/tag/1.31.0), [1.32.0](https://github.com/green-dalii/obsidian-llm-wiki/releases/tag/1.32.0), [1.33.0](https://github.com/green-dalii/obsidian-llm-wiki/releases/tag/1.33.0).
