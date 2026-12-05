---
title: "Inside the System (5): Five YAML Files That Shape What Gets Extracted"
description: "Entity types, properties, aliases, page templates, global settings. The schema folder is where a general extractor becomes one that knows your field."
date: 2026-05-24
tags: ["internals"]
series: "inside-the-system"
related: ["modular-architecture", "research-papers-workflow", "contradiction-detection", "monte-carlo-ppr"]
---

A vault that has been ingested for a month has three folders at its root.

```
your-vault/
  sources/       ← Input: your notes, articles, research
  wiki/          ← Output: extracted entities, concepts, links
  schema/        ← Control: how extraction works
```

Most of your time goes into the first two. You add material, run ingestion, read the pages that come out. The third folder holds the rules that made those pages, and it works without you while the defaults fit.

They fit until your field uses a vocabulary the defaults do not have. A patent is not a product. A species is not a concept. Introduced in v1.3.0 and expanded in v1.9.0, the schema layer is where you tell the extractor what your field actually contains.

## Five files decide what gets extracted

```
schema/
  entities.yaml      ← Define entity types and their properties
  concepts.yaml      ← Define concept types and their properties
  aliases.yaml       ← Name normalization rules
  templates.yaml     ← Page generation templates (Handlebars)
  settings.yaml      ← Global extraction settings
```

Every file is optional. Leave one out and the defaults apply. Run with `entities.yaml` alone and add the others the first time a default fails you.

## An entity type is a list of properties

`entities.yaml` is the centre of the system. It says which kinds of entity your wiki recognizes, and what each kind has to know.

```yaml
# schema/entities.yaml
entity_types:
  person:
    description: "A person with professional or research contributions"
    properties:
      name:
        type: string
        required: true
        description: "Full name"
      birth_year:
        type: integer
        required: false
      affiliation:
        type: string
        required: false
        description: "Current or primary institution"
      known_for:
        type: list<string>
        required: false
      h_index:
        type: integer
        required: false
        description: "Google Scholar h-index"
    entity_references:
      - affiliation  # Links to organization entities

  organization:
    description: "An institution, company, or research lab"
    properties:
      name:
        type: string
        required: true
      founded_year:
        type: integer
        required: false
      type:
        type: enum
        values: [university, research_lab, company, nonprofit]
        required: false
      headquarters:
        type: string
        required: false

  product:
    description: "A software product, model, or tool"
    properties:
      name:
        type: string
        required: true
      vendor:
        type: string
        required: true
        description: "Company or organization that created it"
      release_date:
        type: date
        required: false
      version:
        type: string
        required: false
      license:
        type: enum
        values: [MIT, Apache-2.0, GPL-3.0, Proprietary, BSD]
        required: false
    entity_references:
      - vendor  # Links to organization entities
```

`type` is the data type: `string`, `integer`, `float`, `date`, `boolean`, `enum`, `list<string>`, `list<integer>`, `url`.

`required` means the model is instructed to extract that property, and the page is not created without it. Use it sparingly. Requiring six properties on every person is a good way to get fewer person pages.

`enum` restricts a value to a fixed set, and the model maps whatever it reads onto the closest member. That is what makes `license` useful: with `[MIT, Apache-2.0, GPL-3.0, Proprietary, BSD]`, every product page is filterable by license, and "Apache 2" never becomes a second value beside "Apache-2.0".

`entity_references` marks a property as pointing at another entity type. When extraction finds a `vendor`, it writes a `[[wiki-link]]` to the organization page, or creates that page if it does not exist. This is how the graph grows while you are not looking.

## Concepts get their own folder

Concepts are the abstract half. A person is an entity. So is a company, and so is a product. Methods, theories and metrics are concepts. The file is the same shape, with `concept_types` where `entity_types` was.

```yaml
# schema/concepts.yaml
concept_types:
  method:
    description: "A research method, technique, or approach"
    properties:
      name:
        type: string
        required: true
      field:
        type: string
        required: false
      year_introduced:
        type: integer
        required: false
      known_applications:
        type: list<string>
        required: false

  theory:
    description: "A scientific theory or framework"
    properties:
      name:
        type: string
        required: true
      proponents:
        type: list<string>
        required: false
      year_proposed:
        type: integer
        required: false
      status:
        type: enum
        values: [widely_accepted, contested, historical, speculative]
        required: false

  metric:
    description: "A quantitative measurement or evaluation standard"
    properties:
      name:
        type: string
        required: true
      acronym:
        type: string
        required: false
      range:
        type: string
        required: false
        description: "e.g., 0-100, 0.0-1.0"
      typical_use:
        type: string
        required: false
```

The split is not decoration. Entities land in `wiki/entities/` and concepts in `wiki/concepts/`, which is the difference between browsing every person in the vault and wading through every method to find one.

## Two names, one page

v1.9.0 added the alias system, and it does the most work for the least attention. `aliases.yaml` has three jobs: expand an acronym, strip what does not belong in a name, and map translations onto one canonical form.

```yaml
# schema/aliases.yaml
aliases:
  expansions:
    - pattern: "AI"
      expansions:
        - "Artificial Intelligence"
        - "artificial intelligence"
    - pattern: "ML"
      expansions:
        - "Machine Learning"
        - "machine learning"
    - pattern: "LLM"
      expansions:
        - "Large Language Model"
        - "large language model"
    - pattern: "NLP"
      expansions:
        - "Natural Language Processing"
        - "natural language processing"

  stripping:
    - pattern: "^(Dr\\.|Professor)\\s+"
    - pattern: "\\s+(PhD|MD|Esq\\.)$"
    - pattern: "[™©®]"

  cross_language:
    - canonical: "Transformer"
      variants:
        - "Transformer"
        - "Transformer模型"
        - "Transformer 模型"
        - "Transformateur"
    - canonical: "Deep Learning"
      variants:
        - "Deep Learning"
        - "深度学习"
        - "深層学習"
        - "Apprentissage profond"
```

Expansions mean LLM and Large Language Model are the same entity. When the system meets an acronym it checks the list and normalizes to the canonical form.

Stripping runs before matching. Honorifics, suffixes, trademark symbols. Dr. Geoffrey Hinton and Geoffrey Hinton become one page. So do TensorFlow and TensorFlow™.

Cross-language matching is what makes a multilingual vault possible (see [Eight Languages](/blog/posts/eight-languages)). Without it, a Chinese source saying Transformer模型 and an English source saying Transformer produce two pages that never link to each other.

## Templates decide what the page looks like

`templates.yaml` is Handlebars, and it controls the shape of the generated page: which properties appear, in what order, and what is printed when one is missing.

```yaml
# schema/templates.yaml
templates:
  entity_default: |
    # {{name}}

    > **Type:** {{entity_type}}

    {{#if description}}
    {{description}}
    {{/if}}

    ## Properties

    {{#each properties}}
    - **{{@key}}:** {{this}}
    {{/each}}

    ## Sources

    {{#each sources}}
    - [[{{this}}]]
    {{/each}}

    ---
    *Extracted on {{date}}*

  person: |
    # {{name}}

    {{#if properties.affiliation}}
    **Affiliation:** {{properties.affiliation}}
    {{/if}}
    {{#if properties.h_index}}
    **h-index:** {{properties.h_index}}
    {{/if}}

    {{#if description}}
    {{description}}
    {{/if}}

    ## Profile

    {{#each properties}}
    {{#unless @last}}
    - **{{@key}}:** {{this}}
    {{/unless}}
    {{/each}}

    ## Known For

    {{#if properties.known_for}}
    {{#each properties.known_for}}
    - {{this}}
    {{/each}}
    {{else}}
    *No specific contributions recorded yet.*
    {{/if}}

    ## Related Pages

    {{#each related_entities}}
    - [[{{this}}]]
    {{/each}}

    ## Sources

    {{#each sources}}
    - [[{{this}}]]
    {{/each}}
```

There are two defaults, `entity_default` and `concept_default`, plus one named template per type (`person`, `organization`) that overrides the default for that type. Inside a template you get `{{#if}}`, `{{#each}}`, `{{#unless}}` and conditional operators, plus partials and helpers.

## Settings for how much to extract

`settings.yaml` is the global dial.

```yaml
# schema/settings.yaml
settings:
  extraction:
    granularity: medium  # low, medium, high
    property_confidence: 0.7  # 0.0-1.0
    relation_types:
      - affiliation
      - collaboration
      - citation
      - derived_from
    max_entities_per_source: 50
    max_concepts_per_source: 30
    prefer_recent_sources: true

  quality:
    min_description_length: 50
    require_source_citation: true
    deduplicate_on_extraction: true
    cross_reference_on_extraction: false

  output:
    page_format: markdown
    include_frontmatter: true
    frontmatter_fields:
      - title
      - type
      - source
      - extracted
      - aliases
```

`granularity` sets how much comes out. `low` extracts names and types. `medium` adds properties. `high` adds sub-entities and nested relationships, at more tokens per source.

`property_confidence` is the floor for including a property. At 0.7 the model has to be reasonably sure. Lower it and you get more properties and more noise.

`relation_types` lists the relationships tracked between entities, each one producing a bidirectional wiki-link. `prefer_recent_sources` gives newer material priority for the same entity, which matters to [Contradiction Detection](/blog/posts/contradiction-detection/). `deduplicate_on_extraction` merges a new extraction into an existing page instead of creating a second one. `cross_reference_on_extraction` links new entities to existing ones immediately, which slows ingestion and produces a denser graph on the first pass.

## A research schema, end to end

Cut down for AI/ML literature, the same system looks like this.

```yaml
entity_types:
  author:
    properties:
      name: { type: string, required: true }
      h_index: { type: integer }
      institution: { type: string, entity_references: [institution] }
      google_scholar_id: { type: string }
      primary_field: { type: string }
      notable_papers: { type: list<string> }

  institution:
    properties:
      name: { type: string, required: true }
      ranking: { type: integer }
      country: { type: string }
      type: { type: enum, values: [university, corporate_lab, government, nonprofit] }

  paper:
    properties:
      title: { type: string, required: true }
      year: { type: integer, required: true }
      venue: { type: string }
      authors: { type: list<string>, entity_references: [author] }
      citation_count: { type: integer }
      arxiv_id: { type: string }
      status: { type: enum, values: [published, preprint, workshop, under_review] }
```

One source about a new paper now produces the paper with its year, venue and citation count, an author page for each author or a link to one that already exists, an institution page for each affiliation, and bidirectional links between all three. Fifty papers later you have a research directory nobody typed.

## Validate first, then turn on debug

Validate Schema, from the command palette, catches invalid YAML (90% of the errors), references to types that do not exist (`entity_references: [institution]` with no `institution`), circular references between entity types, template syntax errors, and deprecated property types.

Schema Debug Mode shows which rules matched each extraction, why a property was skipped (confidence under the threshold, a missing required field), the rendered page before it was written, and the alias decision for every name.

Validate first. If it passes, turn on debug and ingest one source.

## When schema earns its keep

The defaults run out in a few places:

- your domain has entity types the defaults do not cover: patent, clinical_trial, species
- you need consistent properties, such as a year and a venue on every paper
- you work across languages and need name normalization
- you want a different page layout per entity type
- you are building past 1,000 pages, where sorting and filtering by type stops being a nicety

Skip it under 100 pages, when every source is about one topic with a similar structure, when you are still experimenting, or when you would rather organize pages by hand afterwards.

None of that is a one-way door. Start with nothing, add `entities.yaml` when the defaults run out, and add `aliases.yaml` and `templates.yaml` as the needs show up. Every file is optional and every file builds on the defaults.

The workflow from an empty vault to a working wiki, schema and all, is [Getting Started (Four): Your First 100 Wiki Pages](/blog/posts/first-100-pages). Source on [GitHub](https://github.com/green-dalii/obsidian-llm-wiki).
