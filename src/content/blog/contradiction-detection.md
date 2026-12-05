---
title: "Inside the System (4): When Two Sources Disagree"
description: "Two sources, two values for the same property. What Contradiction Detection compares, what the report says, and the three ways out of a conflict."
date: 2026-05-23
tags: ["internals"]
series: "inside-the-system"
related: ["smart-fix-all", "auto-maintenance", "schema-layer-deep-dive"]
---

In May 2024, half the internet said DeepSeek V2 had 236 billion parameters. The other half said it was a mixture-of-experts model where each token activated 21 billion.

Both numbers were right.

Neither survives an extractor that reads one source at a time. The entity page ends up holding both values, and nothing on it says which source supplied which.

Contradiction Detection is the check that notices. It shipped in v1.8.0 and does two things in order: find the properties two sources disagree about, then write them into a report you can act on. It does not decide which value is right. That stays with you.

## Dates, counts, and descriptions

The most common conflict is a date. Same event, two records, one of them rounded.

| Entity | Property | Source A | Source B |
|--------|----------|----------|----------|
| GPT-4 | release_date | 2023-03-14 | March 2023 |
| Llama 2 | release_date | 2023-07-18 | Summer 2023 |

GPT-4 is the easy case. Normalized to ISO 8601, "2023-03-14" and "March 2023" agree, and the default threshold of 30 days for month-level precision lets them pass. Llama 2 is not easy: "2023-07-18" and "Summer 2023" can be weeks apart. Day-level precision gets a threshold of one day instead. A source that writes a month has given you less than one that writes a day, and the comparison has to allow for that.

Numbers are compared with tolerance rather than equality.

| Entity | Property | Source A | Source B |
|--------|----------|----------|----------|
| Gemini 1.5 Pro | context_window | 1,000,000 tokens | 2,000,000 tokens |
| Mistral 7B | parameters | 7.3B | 7B |

One million against two million is a real conflict: same property, same kind of value, a factor of two apart. 7.3B against 7B is rounding, and the source that wrote 7B probably did not care. Defaults are 10% for parameters and counts, two percentage points for rates. Under the tolerance a difference is logged, not flagged.

The third kind has no common unit.

| Entity | Property | Source A | Source B |
|--------|----------|----------|----------|
| Claude 3 Opus | architecture | Novel transformer variant | Standard decoder-only transformer |
| RAG | effectiveness | State-of-the-art for knowledge tasks | Limited by retrieval quality |

Was Claude 3 Opus architecturally novel or standard? Both descriptions are about architecture. No arithmetic separates them.

So the deterministic matcher looks for opposing keyword pairs first: "novel" against "standard", "state-of-the-art" against "limited", "breakthrough" against "incremental". Only when it finds a candidate does the optional LLM comparator read both descriptions and decide whether they express opposing claims. Keyword pairs are crude on purpose. The matcher only has to cut the pile down to something worth spending tokens on.

That comparator is the only part of the feature that spends tokens, and it is capped. Ten checks by default, roughly 500 to 1,000 tokens each, so about 10,000 tokens at the ceiling. That is $0.01 to $0.03, depending on the provider.

## The cheap pass runs on every lint

The deterministic pass always runs: during Periodic Lint (see [Auto-Maintenance Systems](/blog/posts/auto-maintenance/)) and when you invoke Check Contradictions from the palette. It groups entity pages by canonical name through alias resolution, pulls every property that appears on more than one page, compares values by type, and writes a preliminary report.

The alias resolution is doing more work than it looks like. Without it, two spellings of one name are two entities, and two entities cannot contradict each other.

Two to four seconds on a 1,000-page wiki. No API call. No tokens.

## The second pass asks the model one question

For each qualitative candidate, the model is asked to paraphrase both descriptions, confirm they concern the same aspect, classify the relationship as confirming, contradicting or orthogonal, score its confidence low, medium or high, and suggest text that reconciles the two. It fires only on candidates the matcher already found, and it is rate-limited so that a vault full of them cannot produce a surprise bill.

Orthogonal means the sources were describing different aspects all along. It is the classification that saves you from "fixing" a non-conflict.

```yaml
contradiction_detection:
  llm_assisted:
    enabled: true
    max_qualitative_checks: 10
    model: auto  # Uses your default extraction model
    confidence_threshold: medium
```

`max_qualitative_checks` is the brake. Raise it if the sources justify it. Leave it at ten if you would rather see the bill first.

## What the report says

```
Contradiction Report — 2026-06-01
===================================

Entity: GPT-4
  1. release_date: "2023-03-14" vs "March 14, 2023"
     Status: MINOR (same day, different format)
     Resolution: Auto-merged to 2023-03-14

Entity: Gemini 1.5 Pro
  1. context_window: "1,000,000" vs "2,000,000"
     Sources: paper-v3.md vs blog-post.md
     Status: CONFLICT
     Suggested action: Investigate original sources; one may reference
     standard context window while another includes extended context

Entity: Claude 3 Opus
  1. architecture: "Novel transformer variant" vs "Standard decoder-only"
     Sources: tech-review.md vs architecture-notes.md
     Status: QUALITATIVE_CONFLICT
     Confidence: HIGH
     Suggested action: Review both sources and determine which
     characterization is more accurate, or note that the architecture
     is a novel variant of the standard decoder-only design
```

The report goes to `wiki/log.md` and to the plugin's contradiction viewer. Every entry carries a severity (MINOR, CONFLICT, QUALITATIVE_CONFLICT) and a suggested action.

## Fixing it, asking the model, or leaving it open

Manual correction is the reliable one. Open the source notes, decide which is authoritative, edit the property on the page under `wiki/entities/`, and the next scan confirms the conflict is gone. Use it for facts you can check, and for the case where one source is obviously better than the other.

Resolve Contradiction, run on a single entity, sends the conflicting values and the source excerpts to the model and returns a proposal with its reasoning. You accept, reject or edit it.

The limit is worth stating plainly. It can only see what is in your wiki. If both of your sources are wrong, it will reconcile them into one confident wrong answer. This is a reconciliation tool, not a fact-checker.

The third option is to leave the conflict open. The entry stays in the report with a WONT_FIX status and is not raised again unless new conflicting data appears. That is the right answer when neither source is authoritative, when the conflict does not touch what you use the page for, or when you plan to look into it later and do not want the notification in the meantime. A report full of entries you have already decided to live with is a report you stop opening.

## Making fewer of them

Priority order first. When the matcher finds two values and one source outranks the other, the higher-priority value wins and the entry is logged as NOTE rather than CONFLICT.

```yaml
sources:
  - path: papers/
    priority: 10
  - path: blog_posts/
    priority: 5
  - path: notes/
    priority: 1
```

Names have to match before values can be compared. If one source says Geoffrey Hinton and another says G. Hinton, the pages never meet. The variants go in the alias rules of the [schema layer](/blog/posts/schema-layer-deep-dive/).

Source type is worth recording: research paper, blog post, documentation, personal note. The report includes it, and it usually tells you which side to trust without opening either file.

After a batch ingest, scan `wiki/log.md` for warnings about overlapping entities. Six of those are cheaper to fix now than forty conflicts later.

Tolerance is a domain decision. A wiki about ancient Rome needs a wider date window than one about API versions.

```yaml
contradiction_detection:
  tolerance:
    date_days: 30
    numerical_percent: 10
    percentage_points: 2
```

## The rest of the settings

```yaml
contradiction_detection:
  enabled: true
  run_on_lint: true
  tolerance:
    date_days: 30
    numerical_percent: 10
    percentage_points: 2
  llm_assisted:
    enabled: true
    max_qualitative_checks: 10
    model: auto
    confidence_threshold: medium
  reporting:
    max_contradictions_per_entity: 5
    include_resolved: false
    log_to_file: true
```

`run_on_lint` is what puts the cheap pass inside the periodic sweep. `max_contradictions_per_entity` stops one badly extracted page from filling the report on its own. `log_to_file` writes it to `wiki/log.md`.

## Structure first, then content

Smart Fix All (v1.7.11) handles the structural complaints: duplicate pages, dead links, orphans, empty pages. Contradiction Detection handles the content ones. Run them in that order, structure first.

Both are lint checks. Both produce a report you can act on, both run from the command palette, and both can be wired into Periodic Lint. They answer different questions: is the wiki well formed, and is it consistent.

Where the content came from in the first place is the next post, [Inside the System (5): Five YAML Files That Shape What Gets Extracted](/blog/posts/schema-layer-deep-dive/). A schema tuned to your field prevents some of these conflicts before they happen.

Source on [GitHub](https://github.com/green-dalii/obsidian-llm-wiki).
