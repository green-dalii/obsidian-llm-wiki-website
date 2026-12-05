---
title: "Workflow Guide (5): Mapping Your Wiki Pages onto Obsidian Canvas"
description: "Graph View redraws itself every time you open it. A canvas keeps the arrangement you chose, so eleven pages can show hierarchy and direction."
date: 2026-05-29
tags: ["guides"]
series: "workflow-guides"
related: ["daily-knowledge-loop", "introducing-llm-wiki", "schema-layer-deep-dive"]
---

Eleven pages on DeepSeek, eleven nodes, and Graph View gives you a cloud that has rearranged itself since you last looked. Multi-head Latent Attention has moved. The edge you were following now crosses three others.

Nothing is broken. A force-directed layout has no memory of what you were reading.

A canvas is a file where you put the cards yourself. Same pages, same links, and the position is a claim you made: this belongs above that, these three are one group, this one sits in the middle because it is the middle.

The model writes the pages. You decide where they go.

## The graph redraws itself every time

Graph View does one thing nothing else does. Every note is a node, every link is an edge, and you can see clusters, find orphans, and watch the vault thicken.

The costs appear when you try to read it.

Positions come from the layout algorithm, so "Attention Mechanism" cannot sit at the top while "GPU Optimization" sits at the bottom, and every reopen reshuffles.

Edges carry no type. A connects to B says nothing about whether A causes B, references it, contradicts it, or builds on it. All edges look the same.

Pages of different kinds look the same too. A person, a concept and a source article are identical dots, which is no help when the question is whether you have written about the people in this project at all.

And the arrangement belongs to the algorithm. You cannot say "these five papers are the foundation and these three are applications on top" and have it stay said.

## Canvas is the layout you chose

Canvas takes the structure ingestion already produced and makes it visible.

A run over a source leaves entity pages, concept pages and bidirectional links behind. That structure is real. It is in the file system, and it is in Graph View, which means you have to go looking for it.

On a canvas you drag pages out of the file explorer, place them where they belong, draw labelled arrows, and add groups or notes. The file is JSON, it lives next to your notes, it survives restarts, it syncs through Obsidian Sync or Git, and you can send it to someone.

## Getting the pages onto the canvas

1. Find the pages. Search by tag or keyword, or ask the query panel: "List all the concept pages in my Wiki related to transformer architectures." Paste the result into a scratch note.
2. `Cmd+P` → "Create new Canvas", named after the topic: "Transformer Architecture Knowledge Map", "Attention Mechanism Research Landscape", whatever your domain calls it.
3. Drag the pages over one at a time and place them by what they are. Foundational concepts at the bottom or left, applied methods at the top or right, derived techniques between them, related sub-topics clustered in their own region.

Arrows carry the rest: "builds on", "influences", "contradicts", "extends". Graph View cannot draw any of that.

## The same eleven pages, arranged

You have been reading about DeepSeek. A handful of ingested papers and articles have left these pages in the wiki:

- DeepSeek (company entity)
- Mixture of Experts (concept)
- Multi-head Latent Attention (concept)
- DeepSeekMoE Architecture (concept)
- DeepSeek V2 (model entity)
- DeepSeek V3 (model entity)
- DeepSeek R1 (model entity)
- Reinforcement Learning from Human Feedback (concept)
- Inference Optimization (concept)
- Caching Strategies (concept)
- Model Distillation (concept)

Graph View renders eleven nodes with edges between them. Accurate, and too crowded to read.

On a canvas they end up like this:

```
Top row:              DeepSeek V2    DeepSeek V3    DeepSeek R1
                      (models)       (models)       (models)

Middle row:           MoE ──────→ Multi-head Latent Attention ──────→ Inference Optimization
                      (architecture)     (innovation)                 (application)

Bottom row:           RLHF ───→ Distillation ───→ Caching
                      (training)     (compression)   (deployment)
```

Position does work the edges cannot. Type comes from position: models in a row, architectures in another, training methods in a third, none of it requiring you to read a card. Direction comes from the arrows: Multi-head Latent Attention points at Inference Optimization because the innovation is what makes the optimization possible, and RLHF points at Distillation because RLHF produces the model that gets distilled. And Multi-head Latent Attention sits in the centre with the most connections, which says it is the key innovation in the DeepSeek line. Graph View draws that page with a lot of edges. The canvas says it by putting it in the middle.

## What else a card can hold

Select related cards, press `Cmd+G`, and you have a group with a coloured border and a label. One colour per theme helps: blue for architectures, green for training methods, orange for deployment.

Text-only cards hold what the model would never write. "I think this method would work well for long-context retrieval tasks. Need to test."

Images go in the same way. A screenshot or the architecture diagram from the paper sits next to the page that describes it, and both get easier to use.

Nothing says one topic gets one canvas. Attention methods get one, deployment infrastructure gets another; they reference overlapping pages and tell different stories about the same knowledge.

`[[wiki-links]]` work inside card text, so clicking one opens the page it names, and a wiki page can link back to the canvas file. The layout and the vault stop being separate places.

## Fifty nodes is about the ceiling

| Aspect | Graph View | Canvas |
|--------|-----------|--------|
| Best for | Quick overview, finding orphans, spotting clusters | Deep understanding, presenting structure, planning |
| Layout | Algorithmic, changes on reopen | Manual, persistent, intentional |
| Relationships | Undirected edges | Directed arrows with labels |
| Grouping | By color (local graph) only | By spatial position and group nodes |
| Annotations | None | Text cards, images, links |
| Maintenance | Automatic (updates with Wiki) | Manual (requires curation) |
| Scale | Works at any size | Best for 10-50 nodes |
| Time investment | Zero (it just renders) | 15-30 minutes per Canvas |

Use Graph View when the question is what changed: which pages are new, whether anything is orphaned, how dense the whole thing has become. It renders itself and costs nothing.

Use a canvas when the question is how the topic works: what depends on what, what is central, what sits at the edge. That costs 15 to 30 minutes per canvas, and the honest range in the table is ten to fifty nodes.

Both, in the end. Graph View is the radar. The canvas is the map.

## Where saved queries land

The two features compose.

Query the wiki about a topic, get a synthesis, save it, then drag the new page onto the canvas where it belongs. The canvas now shows the new arrangement, and the wiki has the page indexed for the next query.

The canvas holds the organisation the model cannot express. The model holds the connections the canvas would miss.

Next is [Workflow Guide (Six): Zotero/PDF Integration](/blog/posts/zotero-pdf-integration), the chain from Zotero to Obsidian to the wiki for academic literature. The plugin is on [GitHub](https://github.com/green-dalii/obsidian-llm-wiki).
