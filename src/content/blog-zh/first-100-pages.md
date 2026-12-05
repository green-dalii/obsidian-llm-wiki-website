---
title: "入门必读（4）：先摄入三篇，别喂整个库"
description: "从空 vault 到一百个页面：装好插件、挑两三篇熟悉的笔记、跑一次摄入、读报告、提一个问题。"
date: 2026-04-28
tags: ["入门必读"]
related: ["introducing-llm-wiki", "obsidian-basics", "schema-layer-deep-dive", "daily-knowledge-loop"]
series: "getting-started"
---

## 别把整个库喂进去

第一天全量摄入是几乎所有人都会犯的错。这一趟最贵，回来的两百个页面你也没有理由打开。

挑两三篇已经很熟的文档。十个你看得懂的页面胜过两百个你看不懂的。看它们长出来，比盯着两百页发呆有用。

## 先把它接到一个模型上

1. 从 Obsidian 社区插件市场装本插件。
2. 打开设置 → Karpathy LLM Wiki。
3. 选一家服务商。DeepSeek V4-Flash 是最好的起点。
4. 填入 API 密钥，点「获取模型」，选一个模型。
5. 点「测试连接」。绿色「LLM 就绪」指示灯亮起，这一步就通了。
6. 点「保存设置」。

## 一条笔记，一条命令

哪一条都行，位置不限：博客文章、论文摘要、研究笔记。笔记留在原地，插件就地读。

打开它，按 `Cmd+P`，运行「Ingest single source」（多个文件用「Ingest from folder」）。一篇普通文章 5–15 秒。

跑完会有一份摄入报告：提取了哪些实体、建了哪些页面、连了哪些链接。

## 先看文件夹，再提问

`wiki/` 里有 `entities/`、`concepts/`、`sources/`、`index.md`、`log.md`。打开两三页，看看里面的 `[[双向链接]]`。Graph View 里，新页面和你的手写笔记在同一张图上。

`Cmd+P` →「Query Wiki」。用你自己的话问刚摄入的那篇。答案是从你的笔记里拼出来的，不来自互联网。

## 放大之前

先用便宜的模型起步，页面太薄再往上换。Lint 报出缺少别名时，跑一次 Complete Aliases。`wiki/log.md` 记着每一次操作，某一页写歪了，先从那里查。

源码在 [GitHub](https://github.com/green-dalii/obsidian-llm-wiki)。
