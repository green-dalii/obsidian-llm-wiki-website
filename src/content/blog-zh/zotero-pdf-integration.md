---
title: "实践指南（6）：Zotero、Obsidian，和一座属于你的论文 Wiki"
description: "一篇标注过的 PDF 变成 20 个互链页面，作者和数据集都在里面。导出模板、必须改的设置，以及这条链路会断在哪五处。"
date: 2026-05-30
tags: ["实践指南"]
series: "workflow-guides"
related: ["research-papers-workflow", "web-clipper-workflow", "schema-layer-deep-dive"]
---

去年标注过的一篇 PDF 里有十二条高亮，其中一条正好是你这周要用的。你记得当时写过什么评论，但不记得它在哪篇论文里。

Zotero 到这里就帮不上了。标注能在 PDF 里搜到，却不在你的笔记旁边；它们不会跟另一篇论文的概念交叉引用，Obsidian 也查不到。

下面这条链路只多一步。照常在 Zotero 里标注，把笔记导出到 `sources/`，跑一次摄入。导出花两三秒，换来实体页面、概念页面和链接，就像这篇论文本来就是一条笔记。

## 整条链路，七步

1. 在 Zotero 里标注 PDF。这一步完全不变。
2. 点「Zotero Integration」→「Create Literature Note」，导出的笔记落到 `sources/`。
3. 在笔记末尾补两三句你自己的观察。这段上下文，是「你的 Wiki」和「一份论文索引」的区别。
4. 跑摄入。插件处理文件夹里所有导出的笔记，在 `wiki/` 下写出实体页面、概念页面和双向链接。
5. 看报告。主要贡献有没有变成概念页？作者是不是都成了实体？
6. 打开 Graph View，看这篇论文连到了什么。
7. 跨库提问。

第 2 步是唯一新增的一步，也是天花板所在。后面的步骤都是机械的，所以模板值得花十分钟。那一条笔记里装着摘要、元数据和所有标注，Wiki 之后看到的就是这些。

## 值得用的那条导出路

[Obsidian Zotero Integration](https://github.com/mgmeyers/obsidian-zotero-integration) 把 Zotero 条目导出成 Obsidian 笔记。它支持：

- 自定义笔记格式模板。
- 自动字段映射：标题、作者、日期、DOI、摘要。
- 选择性导出标注，也就是高亮、笔记和标签。
- 在 Obsidian 里一键导出。

命令面板集成是选它的理由：你不用离开编辑器。模板是它真正重要的理由，因为下游拿到的东西全由导出决定。

想留在 Zotero 里也行：用 Better BibTeX 生成格式化引用，再手动把标注抄过去。格式完全由你控制，代价是每次都得手工。只在 Zotero Integration 跟别的插件冲突时才值得这么做。

## 模板里必须有的东西

结构良好的模板产出丰富的提取，单薄的模板产出单薄的 Wiki。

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

模板里有四处关键。

前置元数据把标题、作者、日期、发表平台、DOI、URL 和引用键变成字段。LLM 本来就把整条笔记当正文读，但字段决定作者名和发表平台能不能变成实体，而不是句子里的几个词。

`{{abstractNote}}` 是文件里最有价值的文本。摘要用浓缩的形式装着论文的贡献、方法和结果。

Notes 部分放 Hypothesis 标注，如果你在那边划词。要是你就在 Zotero 里标注，删掉这行，或者改成你实际用的标注来源。

标注循环把每条高亮渲染成块引用，你的评论以斜体跟在下面。它保住了「作者写的」和「你想的」之间的区别。

## 提取质量从哪来

模板给的是基线，下面五个选择把结果推过基线。

摘要永远不要截断。三百字也照放，关键技术术语常常只出现在摘要里，截掉就漏掉了区分这篇和那篇的实体。论文没有摘要，就自己写两三句。

高亮短语，别高亮单词。单个词（Transformer）提取效果很差；带上下文的五到十五个词（Transformer architecture achieves state-of-the-art results on machine translation）才给模型提供了判断依据，让它知道这条标注指的是什么。

在 Zotero 里加标签和 Extra 字段。像 attention-mechanism、efficiency、transformer 这类标签会跟着导出，也会被处理。Extra 支持自定义键值对，`research-area: NLP` 或 `method-type: attention-optimization` 等于给模型一个分类信号。

高亮和评论分开。高亮是论文的内容，评论是你的分析。混在一起，模型会把你的观点算到作者头上。

五十条标注太多了。这个量要么超出上下文窗口，要么让提取变得发散。挑过的十五到二十条效果更好：这个场景里，质量确实胜于数量。

## 一篇论文会产出什么

摄入会生成三类页面。

实体页：每位作者一页，链到你这个库里同作者的其他论文；摘要或标注里提到的数据集、工具、库、框架各一页。

概念页：论文的核心方法或架构、相关的理论概念、评估指标。

源页面：`wiki/sources/` 里的那一页，装着完整笔记，链到所有被提取出来的东西。

拿《Attention Is All You Need》举例，导出时带上摘要、十二条带评论的标注和元数据。这一条笔记变成大约 20 个页面：8 个作者实体（Vaswani、Shazeer、Parmar、Uszkoreit、Jones、Gomez、Kaiser、Polosukhin），4 个概念实体（Scaled Dot-Product Attention、Multi-Head Attention、Positional Encoding、Transformer Architecture），2 个数据集实体（WMT 2014 英德翻译、WMT 2014 英法翻译），1 个指标实体（BLEU 分数），加上源页面本身。

这些页面互相链接，也连到已有的一切。你要是已经有「Neural Machine Translation」概念页，Transformer 的源页面会自动连过去，双向链接把这篇论文织进已经索引的全部内容里。

## Zotero 答不了的问题

研究型 Wiki 能做到四件文献管理器做不到的事，都出自同一个事实：这些页面可以放在一起查。

作者页会变成一张网络。打开一个作者页，你能看到库里这个人的所有论文，顺着 `[[wiki-links]]` 看到合著者、他们做过的方法、用过的数据集。一年下来，它是一张「谁跟谁合作」的地图。

概念谱系要用问的，不是靠读。问「注意力这个概念在我索引的论文里是怎么演变的？」，它会从 Bahdanau attention 走到 Luong attention，再到 Transformer self-attention，最后到 Flash Attention 的内存优化。这个答案不在任何单篇论文里。

问「根据我索引的论文，比较 Flash Attention 和 Efficient Attention 的效率声明」，模型读相关的概念页和源页，给出对比。手工做就是同时开两篇 PDF 加一个笔记本。

跨领域链接会出现，因为提取不看文件夹。多数文献管理器把 NLP、计算机视觉和强化学习分别放进不同文件夹。一篇视觉论文里的方法（non-local neural networks）可能被连到 NLP 概念（self-attention）上，只要模型看出相似性，不管你有没有看出来。

## 文献库的设置

- Granularity 用 Fine。学术文本实体密集，每位作者、每个方法、每个数据集、每个指标都值得单独一页。在文献库里，多出来的页面是划算的。
- 源文件夹用 `sources/`。把 Zotero 导出和其他来源放在同一个文件夹，一次摄入就覆盖整个库。
- `schema/` 里的类型列表（如果用了 Schema Layer）：加上 research-paper、author、dataset、method 这四个类型，让模型有分类可放。
- Lint 每周一次。它能抓到重复的作者页（同名带不带中间名缩写），以及指向已删论文的死链。把它排进固定日程。

单独看，这几条都不是必须的。凑在一起，就是论文索引和研究 Wiki 的区别。

## 五处会断的地方

标注必须导出。插件从不读 Zotero 的数据库，只读 Zotero Integration 写出来的笔记。不导出就没有标注，所以把导出做进阅读习惯里，趁你还记得是哪篇。

PDF 本身不会被读取。提取跑在导出的文本上，标注稀疏，Wiki 就稀疏。Wiki 的质量取决于你标得多全、导出的摘要有多完整。

新标注要重新导出。首次导出之后再补高亮，Wiki 看不到，直到你重新导出并重新摄入。摄入是幂等的，重新摄入会更新已有页面而不是造重复，但这个动作仍然要你手动做。

作者名消歧不好。「Tri Dao」「Tri T. Dao」「T. Dao」可能变成同一个人的三个页面。定期跑 Lint，用 Smart Fix All 合并。

大库要花几周。导出并摄入 100 篇论文不是一天的事。每天三到五篇，边处理边检查提取结果，比一次性批量跑出来的连接更有意义。

这些都不改变你怎么读论文，改变的是读完之后东西落在哪。[研究论文工作流](/zh/blog/posts/research-papers-workflow)接着第一次摄入往下走。源码和 issue 在 [GitHub](https://github.com/green-dalii/obsidian-llm-wiki)。
