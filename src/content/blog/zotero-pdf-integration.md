---
title: "Workflow Guide (6): Zotero, Obsidian, and a Wiki for the Papers You Read"
description: "An annotated PDF turns into 20 linked pages, authors and datasets included. The export template, the settings, and the five places the chain breaks."
date: 2026-05-30
tags: ["guides"]
series: "workflow-guides"
related: ["research-papers-workflow", "web-clipper-workflow", "schema-layer-deep-dive"]
---

A PDF you annotated last year has twelve highlights in it, and one of them is the thing you need this week. You can picture the comment. You cannot remember which paper it was in.

That is where Zotero stops helping. The annotations are searchable inside the PDF, not next to your notes. They do not cross-reference another paper's concepts, and Obsidian cannot query them.

The chain below adds one step. Annotate in Zotero as usual, export the note into `sources/`, run ingest. Two or three seconds of export buys entity pages, concept pages and links, as if the paper had been a note all along.

## The chain, end to end

1. Annotate the PDF in Zotero. Nothing about this changes.
2. Click "Zotero Integration" → "Create Literature Note". The note lands in `sources/`.
3. Add two to four sentences of your own at the bottom. That context is what separates your wiki from a generic paper index.
4. Run ingest. The plugin processes every exported note in the folder and writes entity pages, concept pages and bidirectional links under `wiki/`.
5. Read the report. Is the main contribution a concept page? Are the authors entities?
6. Open Graph View and see what the paper connected to.
7. Query across the library.

Step 2 is the only new one, and it sets the ceiling. Everything after it is mechanical, which is why the template is worth ten minutes. That single note carries the abstract, the metadata and every annotation the wiki will ever see.

## The export path worth using

[Obsidian Zotero Integration](https://github.com/mgmeyers/obsidian-zotero-integration) exports Zotero items to notes. It handles:

- Custom templates for the note format.
- Automatic field mapping: title, authors, date, DOI, abstract.
- Selective export of annotations, meaning highlights, notes and tags.
- One-click export from inside Obsidian.

The command palette integration is why it is the route to take: you never leave the editor. The template is why it matters, because everything downstream depends on what the export writes.

If you would rather stay inside Zotero, Better BibTeX generates a formatted citation and you copy the annotations across by hand. Full control of the format, manual steps every time. Worth it only when Zotero Integration conflicts with another plugin.

## What the template has to carry

A structured template produces rich extraction. A sparse one produces a sparse wiki.

```markdown
---
source_type: zotero-export
---

# {{title}}

**Authors:** {{authors}}
**Date:** {{date}}
**Venue:** {{publicationTitle}}
**DOI:** {{DOI}}
**URL:** {{url}}
**Cite key:** {{citekey}}

## Abstract

{{abstractNote}}

## Notes

{{hypothesisAnnotations}}

## Annotations

{% for annotation in annotations -%}
{%- if annotation.annotatedText -%}
> {{annotation.annotatedText}}
{%- if annotation.annotationComment -%}
> — *{{annotation.annotationComment}}*
{% endif %}

{%- endif -%}
{%- endfor %}
```

Four things in there matter.

The frontmatter gives the model title, authors, date, venue, DOI, URL and cite key as fields. It reads the whole note as content anyway, but the fields are how author names and venues become entities instead of sentences.

`{{abstractNote}}` is the most valuable text in the file for extraction. An abstract carries the contributions, the methods and the results in condensed form.

The Notes section holds Hypothesis annotations, if that is where you highlight. If you annotate in Zotero, delete the line or point it at the annotation source you do use.

The annotation loop renders each highlight as a blockquote with your comment underneath in italics. That keeps the difference between what the authors wrote and what you thought about it.

## Where extraction quality comes from

The template gives a baseline. These five choices move the result past it.

Never truncate the abstract. Three hundred words is fine, take all of it; technical terms often appear only there, and a truncated abstract loses the entities that tell one paper apart from the next. If the paper has no abstract, write two or three sentences yourself.

Highlight phrases, not words. A single-word highlight ("Transformer") extracts badly. A five-to-fifteen-word span with its context ("Transformer architecture achieves state-of-the-art results on machine translation") gives the model the surrounding words it needs to know what the annotation refers to.

Add tags and the Extra field in Zotero. Tags like "attention-mechanism", "efficiency" and "transformer" survive the export and get processed. The Extra field takes key-value pairs, so `research-area: NLP` or `method-type: attention-optimization` hands the model a category.

Keep highlights and comments apart. Highlighted text is the paper's content; your comment is analysis. Mixed together, the model will attribute your opinion to the authors.

Fifty annotations is too many. That many highlights either exceed the context window or produce diffuse pages. Fifteen to twenty chosen ones extract better, and quality over quantity applies here as much as anywhere.

## What one paper produces

Ingest produces three kinds of page.

Entity pages: one per author, linked to the other papers you have by that author, plus pages for the datasets, tools, libraries and frameworks the paper mentions.

Concept pages: the core method or architecture, the related theory, the evaluation metrics.

A source page in `wiki/sources/` holding the full note and linking to everything extracted from it.

Take "Attention Is All You Need", exported with its abstract, twelve annotated highlights and metadata. That single note becomes roughly 20 pages: 8 author entities (Vaswani, Shazeer, Parmar, Uszkoreit, Jones, Gomez, Kaiser, Polosukhin), 4 concept entities (Scaled Dot-Product Attention, Multi-Head Attention, Positional Encoding, Transformer Architecture), 2 dataset entities (WMT 2014 English-to-German and WMT 2014 English-to-French), 1 metric entity (BLEU score), and the source page.

All of them link to each other and to what already exists. If the wiki has a Neural Machine Translation concept page, the Transformer source page links to it without being asked, and the bidirectional links tie the paper into everything already indexed.

## Questions Zotero cannot answer

A research wiki does four things a citation manager cannot, and they all come from the same fact: the pages are queryable together.

An author page becomes a network. Open one and you get every indexed paper by that author, with `[[wiki-links]]` to co-authors, the methods they built and the datasets they used. A year in, it is a map of who works with whom.

Concept genealogy is a query rather than a reading list. "How has the concept of attention evolved in my indexed papers?" traces Bahdanau attention through Luong attention, Transformer self-attention and Flash Attention's memory optimization. That answer exists in no single paper.

"Compare the efficiency claims of Flash Attention and Efficient Attention based on my indexed papers." The model reads the relevant concept and source pages and returns the comparison. By hand it is two PDFs and a notebook.

Cross-domain links appear because extraction ignores folders. Most citation managers keep NLP, vision and reinforcement learning in separate folders. A method from a vision paper ("non-local neural networks") can end up attached to an NLP concept ("self-attention") when the model sees the similarity, whether or not you ever did.

## Settings for a literature vault

- Granularity: Fine. Academic text is dense with entities, and every author, method, dataset and metric deserves a page of its own. The extra pages pay for themselves in a literature vault.
- Source folder: `sources/`. Keep Zotero exports with the other sources so a single ingest covers the whole library.
- Types list in `schema/`, if you use the Schema Layer: add "research-paper", "author", "dataset" and "method" so the model has the categories to put entities in.
- Lint: weekly. It catches duplicate author pages, the same name with and without middle initials, and dead links to papers you deleted. Put it on a schedule.

None of them are required. Together they are the difference between a paper index and a research wiki.

## Five things that break

Annotations have to be exported. The plugin never reads Zotero's database, only the notes Zotero Integration writes. No export, no annotations, so build the export into your reading routine before you forget which paper it was.

The PDF itself is not read. Extraction runs on the exported text, which means sparse annotations give a sparse wiki. The quality of the wiki depends on how completely you annotate and how much of the abstract the export carries.

New annotations need a new export. Add highlights after the first export and the wiki will not see them until you export and ingest again. Ingest is idempotent, so the pages are updated rather than duplicated, but the action is still manual.

Author names disambiguate badly. "Tri Dao", "Tri T. Dao" and "T. Dao" can become three pages for one person. Lint periodically and merge them with Smart Fix All.

A large library takes weeks. Exporting and ingesting 100 papers is not a one-day job. Three to five a day, checking each extraction as you go, produces better connections than a bulk run.

None of this changes how you read papers. It changes where the reading ends up, and [the research papers workflow](/blog/posts/research-papers-workflow) picks up from the first ingest. Source and issue tracker are on [GitHub](https://github.com/green-dalii/obsidian-llm-wiki).
