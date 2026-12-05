---
title: "Workflow Guide (4): From Papers to a Queryable Research Wiki"
description: "One note per paper, one page per author and method, and queries that reach across everything you read. The template, the granularity, and where the chain breaks."
date: 2026-05-28
tags: ["guides"]
series: "workflow-guides"
related: ["zotero-pdf-integration", "schema-layer-deep-dive", "contradiction-detection"]
---

Twenty papers in, and you still cannot remember which one held the attention numbers you need this week.

You read them one at a time. Each PDF gave you one idea, and you filed it in your head. Heads do not scale that well. By paper twenty the ideas have blurred into a general feeling that you read something useful about attention, maybe twice, with no idea where.

The connections are the part no single file holds. Flash Attention is not interesting on its own. It is interesting because you remember that the Transformer paper introduced attention, that scaling laws showed the cost grows quadratically, that sparse attention was an earlier patch, and that Flash Attention fixes one specific bottleneck in that chain.

None of that is in any PDF. It lives between the papers.

## One page per thing, linked to the rest

A research wiki gives every element its own page:

- **Authors** — one page per researcher, listing their papers, methods, and datasets
- **Methods** — one page per technique or algorithm, linked to the papers that use and cite them
- **Datasets** — one page per benchmark or dataset, linked to evaluation results
- **Theories** — pages for theoretical contributions, linked to supporting and contradicting papers
- **Concepts** — pages for key ideas, with backlinks showing which papers reference them

Every page uses `[[wiki-links]]` to connect to the pages it belongs with. Graph View shows the clusters. Query lets you ask "What do my papers say about attention mechanism efficiency?" and get an answer synthesized from every paper you've processed.

## The note has to carry the paper

The graph is only as good as the notes going into it. A PDF dump with no structure produces a sparse graph. A prepared note produces a connected one.

Create a note in `sources/` for each paper, with these sections:

**Basic information:**
- Title and authors
- Publication venue and year
- DOI or URL for the full paper
- Research area (NLP, computer vision, reinforcement learning, etc.)

**Core contribution (2-3 sentences):**
What problem does this paper solve? What's the key insight? Be specific. "They propose a new attention mechanism" is too vague. "They show that causal masking in attention can be factored out of the softmax computation, reducing memory from quadratic to linear" is useful.

**Methodology (3-5 sentences):**
How does it work? High-level description. Include key equations or architectural choices if relevant. This section generates the most entity extractions.

**Key results:**
Quantitative results on specific benchmarks. Include datasets, metrics, and comparison baselines. These generate dataset and metric entities with links back to the paper.

**Limitations (1-2 sentences):**
What does the paper acknowledge as limitations? This is important for balanced queries later. When you ask "What are the trade-offs of method X?" the LLM draws from limitations sections.

**Personal observations (2-3 sentences):**
Set this apart with a heading like "My Notes." This is your original analysis — how this paper connects to others you've read, what questions it raises, or how you might apply it. The LLM includes personal observations in query responses, making your Wiki personal rather than just a collection of abstracts.

**Full example note:**

```markdown
---
source_type: research-paper
---

# Flash Attention: Fast and Memory-Efficient Exact Attention

**Authors:** Tri Dao, Daniel Y. Fu, Stefano Ermon, Atri Rudra, Christopher Ré
**Venue:** NeurIPS 2022
**DOI:** 10.48550/arXiv.2205.14135
**Area:** Efficient Deep Learning

## Core Contribution
Shows that the standard attention computation (QK^T → softmax → PV) can be tiled over
the available SRAM on GPUs, reducing memory from quadratic O(N²) to linear O(N) without
approximation. Previous approaches used sparse attention or kernel fusion, but Flash
Attention is the first to achieve exact softmax computation with IO-aware tiling.

## Methodology
Uses three key ideas:
1. **Tiling** — Q, K, V matrices are split into blocks that fit in GPU SRAM
2. **Recomputation** — Attention matrix is recomputed during backward pass instead of stored
3. **Online softmax** — Softmax normalization is computed incrementally across blocks

## Key Results
- BERT training: 15% faster than PyTorch attention baseline
- GPT-2 training: 13% faster
- Memory: O(N) instead of O(N²), enabling 64K+ sequence lengths on a single GPU
- Tested on A100 GPUs with 40GB HBM and 192KB SRAM per 108 streaming multiprocessor

## Limitations
- Requires CUDA kernels; no pure PyTorch implementation
- Speedup depends on batch size and sequence length; less benefit for small sequences
- Current implementation is for training only; inference requires separate optimization

## My Notes
This connects directly to the Transformer paper and Sparse Attention survey I already
indexed. Flash Attention addresses the quadratic memory bottleneck of vanilla attention.
The tiling approach is similar to how matrix multiplication is optimized in cuBLAS.
```

## Granularity decides how many pages you get

Research papers benefit from different granularity levels depending on the paper type:

- **Fine** — for research papers. Every method, dataset, author, metric, and concept gets its own page; one paper can produce 15-25 pages.
- **Standard** — for survey papers or tutorial-style content. Broad overviews need fewer entity pages because the concepts are less specific; a survey may produce 8-12 pages.
- **Coarse** — for background reading or papers outside your main research area. You get 3-5 broader pages that capture the paper's main contribution without deep technical extraction.

Fine for the papers you will cite, Standard for the ones you only need to know about, Coarse for background reading.

## What to check after each ingest

Ingest the paper note by running **Ingest Sources**. The process takes 15-30 seconds per paper depending on length and granularity.

After ingest, read the extraction report. The authors should be there as entity pages, the main method — "Flash Attention" — should have become a concept page, datasets and benchmarks should be separate entity pages, and the report should show links to the Wiki pages you indexed earlier.

Open `wiki/entities/` and look for author pages: Tri Dao's should list Flash Attention and any other paper you've indexed by him. Open `wiki/concepts/` and check "Attention Mechanism" — it should carry backlinks from every paper that discusses attention, and it grows richer with each one.

Run **Lint Wiki** straight after ingest to check for extraction issues. Common research-paper issues include:

- Duplicate author pages (same name with and without middle initial)
- Empty entity pages (rare but possible for obscure terms)
- Broken links (if a referenced paper hasn't been indexed yet, links to it appear dead until you index it)

## The second paper is where links appear

The real value shows up once you have indexed several papers on the same topic. Each new paper strengthens the network.

Index "Attention Is All You Need" (the original Transformer paper) and the LLM creates pages for:

- Transformer architecture
- Scaled dot-product attention
- Multi-head attention
- Encoder-decoder architecture
- Vaswani et al. (author entity)

Then index Flash Attention. The LLM creates new pages for the Flash-specific methods and concepts. But it also:

1. Links "Flash Attention" to "Attention Mechanism" (existing concept)
2. Links "Tri Dao" to "Transformer" (because Flash Attention builds on the Transformer's attention)
3. Adds "O(N²) memory bottleneck" as a new concept, linked to both papers
4. Updates the "Scaled dot-product attention" page with a mention of Flash Attention's optimization

The network grows denser without manual intervention. Each new paper creates more cross-links than the previous one, because there is more existing content to connect to.

## Queries that need more than one paper

Once you have 5+ papers indexed, the Query interface becomes a research tool.

- "What methods have been proposed to optimize attention mechanism efficiency?"
- "Which papers in my Wiki benchmark on the GLUE dataset?"
- "What are the limitations of current attention optimization approaches, according to my indexed papers?"
- "Compare the memory requirements of standard attention vs. Flash Attention based on my notes."
- "Which authors appear in multiple papers I've indexed?"

These queries work because the LLM has a unified body of knowledge — all your indexed papers as interconnected pages — rather than separate PDF files in a folder.

## What three papers look like together

You index three papers about attention mechanisms, with these notes:

- "Attention Is All You Need" — introduces the Transformer architecture. Fine granularity.
- "Flash Attention" — memory-efficient exact attention. Fine granularity.
- "Efficient Transformers: A Survey" — an overview of efficient attention methods. Standard granularity.

After all three are ingested, your Wiki contains approximately 50 pages: 15-20 from each paper. The entity pages include:

- 6 author pages (Vaswani, Tri Dao, etc.)
- 10 method pages (Scaled dot-product attention, Multi-head attention, Tiling, Recomputation, etc.)
- 5 dataset pages (WMT 2014, GLUE, etc.)
- 15 concept pages (Attention Mechanism, Sequence-to-Sequence, IO-aware, etc.)

The Graph View shows one connected cluster, not three separate ones: the Flash Attention page links to the Transformer page, the Survey page links to both, and "Efficient Attention" has backlinks from all three.

Querying "What are the different approaches to efficient attention mentioned in my papers?" returns a synthesis covering sparse attention (from the survey), Flash Attention's tiling (from the Flash paper), and the original Transformer attention as the baseline (from the Transformer paper). The answer draws from all three sources because they are all linked in your Wiki.

That is the whole workflow: one note per paper, one ingest, a look at what it extracted, and a query once the fifth paper is in. [Workflow Guide (Five): Canvas + LLM Wiki](/blog/posts/canvas-llm-wiki) lays the pages you have built out on an Obsidian Canvas. Source is on [GitHub](https://github.com/green-dalii/obsidian-llm-wiki).
