---
title: "深入解析（5）：五个 YAML 文件决定提取什么"
description: "实体类型、属性、别名、页面模板、全局设置。schema 文件夹是一台通用提取器变成一个懂你领域的提取器的地方。"
date: 2026-05-24
tags: ["深入解析"]
series: "inside-the-system"
related: ["modular-architecture", "research-papers-workflow", "contradiction-detection", "monte-carlo-ppr"]
---

跑了一个月摄入之后，你的库根目录下有三个文件夹。

```
your-vault/
  sources/       ← 输入：你的笔记、文章、研究材料
  wiki/          ← 输出：提取的实体、概念、链接
  schema/        ← 控制：提取方式的定义
```

你的时间大部分花在前两个里。加材料，跑摄入，读它产出的页面。第三个文件夹放着产出这些页面的规则，只要默认值还合用，它可以一直不需要你。

默认值一直合用，直到你的领域里出现它不认识的词。专利不是产品，物种不是概念。Schema 层从 v1.3.0 引入、v1.9.0 大幅扩展，你在这里告诉提取器你的领域到底有什么。

## 五个文件决定提取什么

```
schema/
  entities.yaml      ← 定义实体类型及其属性
  concepts.yaml      ← 定义概念类型及其属性
  aliases.yaml       ← 名称规范化规则
  templates.yaml     ← 页面生成模板（Handlebars）
  settings.yaml      ← 全局提取设置
```

每个文件都是可选的。少一个就用内置默认值。可以只放 `entities.yaml`，等某个默认值第一次不够用时再加别的。

## 一个实体类型就是一串属性

`entities.yaml` 是这套系统的中心。它说明你的 Wiki 认得哪几类实体，每一类该有哪些属性。

```yaml
# schema/entities.yaml
entity_types:
  person:
    description: "有专业或研究贡献的个人"
    properties:
      name:
        type: string
        required: true
        description: "全名"
      birth_year:
        type: integer
        required: false
      affiliation:
        type: string
        required: false
        description: "当前或主要机构"
      known_for:
        type: list<string>
        required: false
      h_index:
        type: integer
        required: false
        description: "Google Scholar h-index"
    entity_references:
      - affiliation  # 链接到组织实体

  organization:
    description: "机构、公司或研究实验室"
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
    description: "软件产品、模型或工具"
    properties:
      name:
        type: string
        required: true
      vendor:
        type: string
        required: true
        description: "创建它的公司或组织"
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
      - vendor  # 链接到组织实体
```

`type` 是数据类型：`string`、`integer`、`float`、`date`、`boolean`、`enum`、`list<string>`、`list<integer>`、`url`。

`required` 表示模型被要求提取这个属性，没有它就不建这一页。谨慎用。要求每个人物身上都有六个属性，是一个让人物页变少的好办法。

`enum` 把一个值限制在固定集合里，模型把读到的内容映射到最接近的那一项。`license` 因此变得有用：有了 `[MIT, Apache-2.0, GPL-3.0, Proprietary, BSD]` 之后，每个产品页都能按许可证筛，而「Apache 2」永远不会变成「Apache-2.0」旁边的第二个值。

`entity_references` 标记某个属性指向另一类实体。提取到 `vendor` 时，它写出一个指向组织页的 `[[wiki-link]]`，组织页不存在就顺手建一个。图谱就是在你不看的时候这样长起来的。

## 概念有自己的文件夹

概念是抽象的那一半。人是实体。公司是实体，产品也是。方法、理论、指标是概念。文件结构一样，只是 `concept_types` 顶替了 `entity_types`。

```yaml
# schema/concepts.yaml
concept_types:
  method:
    description: "研究方法、技术或途径"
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
    description: "科学理论或框架"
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
    description: "定量测量或评估标准"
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
        description: "例如 0-100、0.0-1.0"
      typical_use:
        type: string
        required: false
```

这个区分不是装饰。实体落在 `wiki/entities/`，概念落在 `wiki/concepts/`，这就是「浏览库里所有人」和「在一堆方法里翻找」的差别。

## 两个名字，一个页面

v1.9.0 加了别名系统，它是花最少注意力、干最多活的那一部分。`aliases.yaml` 干三件事：展开缩写，剥掉不属于名字的东西，把不同语言的写法映射到同一个规范形式。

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

展开让 LLM 和 Large Language Model 成为同一个实体。系统遇到缩写会查这份列表，规范化到标准形式。

剥离在匹配之前跑。头衔、后缀、商标符号。「Dr. Geoffrey Hinton」和「Geoffrey Hinton」是同一个页面。「TensorFlow™」和「TensorFlow」也是。

跨语言匹配才让多语言库成立（见[《八种语言》](/zh/blog/posts/eight-languages)）。没有它，一份中文来源里的「Transformer模型」和一份英文来源里的「Transformer」会变成两个永不相连的页面。

## 模板决定页面长什么样

`templates.yaml` 是 Handlebars，它控制生成页面的形状：哪些属性出现、按什么顺序、缺一个的时候打印什么。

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

两类默认模板，`entity_default` 和 `concept_default`，加上每个类型一个命名模板（`person`、`organization`），覆盖该类型的默认值。模板里能用 `{{#if}}`、`{{#each}}`、`{{#unless}}` 和条件运算符，Handlebars 剩下的东西也在：partials 和 helpers。

## 提取多少，由设置决定

`settings.yaml` 是全局的那个旋钮。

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

`granularity` 决定出来多少。`low` 只提名称和类型。`medium` 加上属性。`high` 加上子实体和嵌套关系，每个来源花的 token 更多。

`property_confidence` 是某个属性被收进来的下限。0.7 意味着模型得有相当把握。调低会提更多属性，也带进更多噪音。

`relation_types` 列出实体之间要跟踪的关系，每一种都生成双向 wiki 链接。`prefer_recent_sources` 让同一实体的新材料优先，这一点和[矛盾检测](/zh/blog/posts/contradiction-detection/)有关。`deduplicate_on_extraction` 建新页之前先看有没有已存在的实体，有就合并进去。`cross_reference_on_extraction` 立刻把新实体连到已有实体上，摄入会变慢，第一版图谱会更密。

## 一套做研究的 Schema

同一套系统，为 AI/ML 文献裁一遍，就是这样。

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

一份关于新论文的来源，现在会产出：论文页，带年份、发表平台、引用数；每位作者，或链接到已存在的作者页；每位作者的机构，或链接到已存在的机构页；以及三者之间的双向链接。五十篇之后，你有了一个没人手打过的研究者目录。

## 先校验，再开调试

Validate Schema 在命令面板里，检查无效的 YAML（90% 的错误在这一步）、引用了不存在的类型（比如 `entity_references: [institution]` 但 `institution` 没定义）、实体类型之间的循环引用、模板语法错误、已弃用的属性类型。

Schema 调试模式显示每条提取命中了哪些规则、某个属性为什么被跳过（置信度低于阈值、缺必填字段）、页面写入之前的渲染结果，以及每个名字的别名解析决定。

先跑 Validate Schema。过了，再开调试，摄入一条来源。

## 什么时候值得上 Schema

默认值不够用，通常在这几处：

- 你的领域有默认类型覆盖不了的实体：专利、临床试验、物种
- 你需要一致的属性，比如每篇论文都得有年份和发表平台
- 你跨语言工作，需要名称规范化
- 你想按实体类型定制页面布局
- 你要建到 1,000 页以上，按类型排序和筛选不再是讲究，是刚需

不到 100 页、来源全是同一主题且结构相似、还在摸索不知道自己要什么属性、或者更愿意提取完手动整理页面，这些情况下可以先不上。

这不是单向门。可以从什么都不写开始，默认值不够了加一个 `entities.yaml`，需要冒出来了再加 `aliases.yaml` 和 `templates.yaml`。每个文件都是可选的，每个都建在默认值之上。

从一个空 vault 到一个能用的 Wiki，含 Schema 在内的完整流程，在[入门指南（四）：创建你的前 100 个 Wiki 页面](/zh/blog/posts/first-100-pages)。源码在 [GitHub](https://github.com/green-dalii/obsidian-llm-wiki)。
