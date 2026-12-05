---
title: "实践指南（3）：让剪藏文章连成一张图谱"
description: "三篇剪藏、一次摄入，24 个页面和 77 条链接。模板怎么设、文件夹放哪，以及把一堆文章变成图谱的那二十秒。"
date: 2026-05-27
tags: ["实践指南"]
series: "workflow-guides"
related: ["chat-history-knowledge-base", "daily-knowledge-loop", "research-papers-workflow"]
---

一周剪下来，文件夹里躺着三篇文章，没有理由再打开：一篇 Transformer 深挖、一篇基础模型综述、一篇 RAG 教程。全文、前置元数据、标签都在。每篇花五秒钟。

它们之间一条链接都没有。

剪藏工具让收集变得太容易，容易到你不再思考自己在收什么。你读了一篇有意思的文章，点一下插件，全文就躺进笔记应用，那一刻确实像学到了什么。等文件夹攒到 200 篇，在里面搜还不如直接 Google 快，文章里的概念全锁在各自的文件里。带标签的书签不是知识。

Obsidian Web Clipper 负责捕获这一半。一个模板加一条命令负责另一半。

## 两个设置和一个模板

Web Clipper 是官方 Obsidian 插件。可以在社区插件市场装，也可以装浏览器扩展。日常用的是扩展。

Chrome、Firefox 或 Safari 都行。装好扩展，点图标连到你的 vault，再选一个目标文件夹。多数人用 `Clippings/` 或 `Inbox/`，其实 vault 里哪个文件夹都可以。

然后建一个模板，前置元数据这么写。这份结构能让 LLM Wiki 处理起来最省事：

```yaml
---
title: "{{title}}"
url: "{{url}}"
date: "{{date}}"
domain: "{{domain}}"
tags:
  - "web-clip"
  - "{{firstTag}}"
---
{{content}}
```

`domain` 是可选的。摄入时 LLM Wiki 不看它，但半年后你想知道某句话从哪来，筛的就是这个字段。

再设两项：文件名格式 `{{date}} {{title}}`，内容格式选整页 HTML 转 Markdown。日期前缀让排序自动成立。全文才是重点，因为模型读的是整个文件，剪藏时被剥掉的段落它就提取不到。全文剪藏提取出来的实体，质量明显高于摘要式片段；模板把正文丢了，你得到的就只是一页标题。

## 三篇文章，24 个页面

假设一周之内剪了三篇。

第一篇《理解 Transformer 架构》，关于自注意力机制、位置编码和多头注意力的技术长文。第二篇《什么是 Foundation Model？》，概述大规模预训练模型、迁移学习和涌现能力。第三篇《RAG 实战指南》，讲检索增强生成、向量数据库和分块策略。

三篇都剪进文件夹之后，`Cmd+P` → 「Ingest from folder」，指向那个文件夹。模型逐个读文件，把里面的实体、概念和关系提出来，写成 `wiki/sources/`、`wiki/entities/`、`wiki/concepts/` 下的页面，页面之间带 `[[双向链接]]`。新页面连回已有页面，出现在 Graph View 里，也能通过 Query 搜到。

摄入报告长这样：

| 文章 | 提取实体数 | 创建页面数 | 建立链接数 |
|------|-----------|-----------|-----------|
| Transformer Architecture | 12 | 8 | 24 |
| Foundation Models | 8 | 6 | 18 |
| Practical RAG Guide | 15 | 10 | 35 |

24 个页面，77 条链接。剪藏摊在一周里花 2-3 分钟，摄入 20 秒。这两步要你自己来：点一下，敲一条命令。剩下的是模型在干活。

## 跨文章的链接从哪来

打开 Graph View。三个聚类，一篇一个，之间连着边。这些边是概念上的：基础模型建立在 Transformer 架构之上，RAG 又需要基础模型才能成立。

Transformer Architecture 实体页连到 Self-Attention 和 Multi-Head Attention。Foundation Models 连到 Pre-training 和 Transfer Learning，也连回 Transformer Architecture，因为基础模型用的就是 Transformer。RAG 连到 Vector Database、Chunking、Embeddings，以及它离不开的 Foundation Models。

三篇独立的文章就这样变成了一张互联的图，连出来的是真实的概念关系，不只是关键词命中。有个细节值得看一眼：Graph View 里 Chunking 连着 Tokenization，而三篇文章里只有一篇出现过「tokenization」这个词。关键词搜索画不出这条边，模型知道这两个东西该放在一起。

## 平时剪藏，周末摄入

能撑过真实一周的节奏是：每天剪，每周摄入。

工作日看到就剪，别停下来摄入，也别管重复。剪藏会补上前置元数据，文件落在文件夹里，你继续读。周末那趟会跟已有的 wiki 内容去重，页面不会膨胀。敢往后拖，靠的就是去重。

周末跑一次 Ingest from folder，把整个文件夹处理完，然后看报告里有没有提取问题。

这么做有两个好处。知识一周处理一次，而不是一天好几次；概念共用的文章在同一趟摄入里一起过模型，能一次连起来，图比逐天摄入更密。

## 真正影响提取质量的东西

剪藏工具连推文都肯存，但 800 字以下的材料没什么可提取的。200 字的摘要产出两三个页面，2000 字的深度长文产出十到十五个。深度比数量有用。

第二个是粒度。Standard 会给每个不同的实体和概念各建一页，又不会切得太碎，普通网页文章用它就够。术语密集的技术长文再切 Fine。

再就是剪藏本身。导航栏、Cookie 提示、评论区都会跟着存下来，提取时全是噪音。摄入前花三十秒在笔记里直接删掉这些，模型的输入干净了，结果看得出来。

最后看一眼源摘要。每条摄入过的笔记都会在 `wiki/sources/` 里得到一份，它告诉你模型究竟提取了什么。如果摘要漏掉了文章的重点，说明提取也漏了，该改的是源笔记：把缺的那段补上，重新摄入。

## 整条链路，按时间算

| 步骤 | 操作 | 工具 | 时间 |
|------|------|------|------|
| 1 | 剪藏文章到 Vault | Obsidian Web Clipper | 5 秒 |
| 2 | 运行 Ingest from folder | LLM Wiki 命令 | 15-30 秒 |
| 3 | 查看摄入报告 | LLM Wiki 报告 | 30 秒 |
| 4 | 探索新页面 | Obsidian Graph View | 5 分钟 |
| 5 | 跨剪藏内容查询 | LLM Wiki Query | 按需 |

从剪藏到知识，大约六分钟。把一个文件从文件夹挪进图谱，真正要你上手的不到一分钟。整套管线就这么跑起来：剪到任意文件夹、每周摄入一次、然后顺着链接在图谱里走。

论文走的是同一条链路，就是[下一篇](/zh/blog/posts/research-papers-workflow)。源码和 issue 在 [GitHub](https://github.com/green-dalii/obsidian-llm-wiki)。
