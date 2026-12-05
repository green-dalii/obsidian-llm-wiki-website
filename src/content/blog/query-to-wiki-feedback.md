---
title: "Workflow Guide (1): Saving a Good Answer Before It Disappears"
description: "A query can produce a page your vault does not have. Save to Wiki writes it into wiki/ with its links, and a similarity check stops duplicates."
date: 2026-05-25
tags: ["guides"]
series: "workflow-guides"
related: ["daily-knowledge-loop", "chat-history-knowledge-base", "introducing-llm-wiki"]
---

Ask the query panel how your notes on attention mechanisms connect to what you wrote about transformer architectures. Four paragraphs come back, drawn from three source articles, with two ideas you never linked sitting in the same sentence.

You read it, close the panel, and it is gone.

That answer was a page, briefly. Nothing in the vault contained the synthesis before the query, and nothing contains it now.

Save to Wiki writes it into `wiki/` as a page like any other: linked to the entities and concepts it mentions, indexed, and in the context of every query that comes after. Ingestion grows the wiki from what you read. A saved query grows it from what you worked out.

## What earns a permanent page

Most answers do not need one. Four kinds do.

The first is a synthesis you could not have written in one sitting. Ask "What do my notes say about retrieval-augmented generation across my different source articles?" and the answer cross-references entities from several articles, joins concepts you wrote months apart, and produces something no single page states. Save it.

A comparison earns a page too. "Compare DeepSeek V4-Flash with Claude Sonnet 4.6 for my use case." The model weighs your own notes against each other, and the result is a document later queries can cite. Save it.

A decision, especially one you will want to re-read. "Based on what I've written, should I use RAG or fine-tuning for my project?" The answer traces your reasoning across several sources and lands on a conclusion. In six months you will want the reasoning, not just the conclusion.

The fourth has no immediate use at all. The model notices that your notes on X and Y imply a pattern where Z appears under specific conditions. That came out of the combination, and no single source holds it.

The rule under all four: save when the answer contains a synthesis future-you would read. Useful today and worthless next week means leave it in the panel.

## Most answers should stay in the panel

A single fact from a single source does not need a page. "When was the Attention Is All You Need paper published?" is one line and one source, and a page built around it is noise.

Neither does anything the wiki already holds. Ask "What is a transformer architecture?" and the model rephrases an existing entry. No new knowledge came out of the exchange.

Time-bound answers expire on their own. "What did I write last week about project deadlines?" is worth nothing by next week, and a permanent page would be stale on arrival.

Speculation is the worst case. "What do you think the next breakthrough in AI will be?" produces a confident answer built from general knowledge rather than your sources. Such a page sits in the vault and gives every future Lint run more to carry.

Saving has a maintenance cost even when it is justified. Every page in the wiki goes through Lint: duplicates, orphans, dead links, alias completeness. Under 200 pages that is negligible. In a large wiki, be selective.

## Ask, read, save, then look

1. Open Query and ask something that spans sources. "How do the papers I've saved about attention mechanisms connect to each other?" is a query. "What year was the Transformer paper published?" is a lookup.
2. Let the answer stream to the end, then read it. A connection that was not in the vault before the query is the thing you are looking for.
3. Press Save to Wiki in the query toolbar. The conversation becomes a page in `wiki/`, and the plugin extracts the key entities and concepts from it into the index.
4. Open the page. It arrives with `[[wiki-links]]` to everything the answer referenced. Check the links, add a note of your own if it needs one. It is a Markdown file, not a locked record.
5. Open Graph View. An answer that drew on three sources leaves the new page with three edges running to pages that already existed.

What you saved is a synthesis, not a transcript, and a synthesis has its own ways of being wrong: misreading a source, over-summarising, drifting into something you would not have said. The plugin flags auto-generated pages in their metadata, so a query page is distinguishable from an ingested one. The flag does not check the content.

## The duplicate check runs first

Save an answer that covers the ground an existing page already holds and no second page gets written.

The plugin compares the answer against your existing pages by semantic similarity before it creates anything. Above a configurable threshold, it offers to append the answer as a note on the existing page instead. That threshold defaults to 0.85. Lower it and the check catches more duplicates, plus a few false positives.

The check catches the most common wiki-quality problem, which is two pages saying one thing in slightly different words. Lint's duplicate detection picks up whatever gets through, but the check at save time is cheaper because the duplicate never exists.

Three settings shape the rest. Auto-save on close writes every conversation when you close the panel, transient ones included, so it only makes sense if you review and clean regularly. Save format chooses the full conversation or the answer alone; answer-only is quieter. Naming takes your question and truncates it by default, with date prefixes, topic prefixes, and manual naming as the alternatives.

## The loop gets denser

Save a synthesis on inference costs, ask about inference costs three months later, and the saved page is already in the query context. The answer starts from the earlier conclusion instead of rebuilding it.

That is the whole cycle: ingest a source, ask a question across entities, save the synthesis, and watch it surface in the next query that touches the topic. Over months, the pages born as query answers tend to become the most-linked ones in the wiki, because they started as connections rather than as raw notes.

The failure mode is age. Delete or rewrite the sources a saved page came from and it can cite information that no longer exists, or contradict what you now believe. Re-ingestion fixes it. Lint flags the dead links in the meantime.

## Three sources, one page

Suppose the wiki holds a page on Mixture of Experts, a page on quantization, and a page on inference optimization. Separate pages with separate links, and nothing that puts them together.

Ask: "Based on my notes, what are the practical trade-offs between MoE and quantization for reducing model inference costs?"

> Your notes on MoE suggest routing overhead increases latency by 10-20% compared to a single dense model of equivalent total parameters. Your quantization notes show INT8 reduces memory by 75% with minimal accuracy loss. For latency-sensitive applications, quantization may be more practical than MoE. For memory-constrained deployments where some latency is acceptable, MoE offers more flexibility since you can adjust the number of active experts at runtime.

No single source says that. Press Save to Wiki and the plugin creates "MoE vs Quantization — Practical Trade-offs", linked to the three pages it drew on.

Three months later you are on a deployment project and ask which trade-offs matter for reducing inference costs. The answer is better because that page is now in front of the model. 15 seconds, three months ago.

Next is [the daily knowledge loop](/blog/posts/daily-knowledge-loop), a full day from morning reading to evening review. The plugin is on [GitHub](https://github.com/green-dalii/obsidian-llm-wiki).
