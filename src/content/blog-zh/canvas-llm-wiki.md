---
title: "实践指南（5）：把 Wiki 页面摆到 Canvas 上"
description: "Graph View 每次打开都重排。Canvas 留住你亲手摆的位置，十一个页面因此能显出层级和方向。"
date: 2026-05-29
tags: ["实践指南"]
series: "workflow-guides"
related: ["daily-knowledge-loop", "introducing-llm-wiki", "schema-layer-deep-dive"]
---

DeepSeek 的十一个页面，十一个节点，Graph View 给你的是一团云，而且和你上次看的时候已经不是同一团。Multi-head Latent Attention 挪了位置。你刚才顺着看的那条边，现在穿过另外三条。

没有东西坏掉。力导向布局不记得你正在读什么。

Canvas 是一个由你亲手摆卡片的文件。同样的页面，同样的链接，而位置本身就是一句判断：这个在上、那个在下，这三个是一组，这一个在中间是因为它确实是中间。

模型写页面。位置你定。

## 图谱每次打开都重排

Graph View 做的那件事别人替不了：每条笔记是节点，每个链接是边，于是你能看见聚类、找到孤立页、看着 vault 慢慢变厚。

你想真拿它读点东西的时候，代价就来了。

位置由布局算法给，「Attention Mechanism」挪不到上边，「GPU Optimization」挪不到下边，每次重新打开都洗一遍牌。

边没有类型。A 连到 B，说不清 A 是导致 B、引用 B、反驳 B，还是建在 B 上。所有边长得一样。

页面种类也一样。一个人、一个概念、一篇源文，都是同样的点。你想确认这个项目里那些「人」到底写过没有，这个形状帮不上忙。

排布归算法。你说「这五篇是基础，那三篇是建在上面的应用」，说完就散了。

## Canvas 留住你摆的位置

摄入已经把结构生成出来了，Canvas 把它摆到明面上。

跑完一份源材料，实体页、概念页和双向链接都留在那里。那些结构是真的。它在文件系统里，也在 Graph View 里，问题只在于：你得先去把它找出来。

Canvas 上，你从文件浏览器把页面拖出来，放在该在的位置，画带方向的箭头，加分组或注释。文件是 JSON，跟笔记放在一起，重启不丢，能用 Obsidian Sync 或 Git 同步，也能直接发给别人。

## 把页面放上画布

1. 找页面。按标签或关键词搜，或者直接问 Query 界面：「列出我 Wiki 中所有与 Transformer 架构相关的概念页面。」把结果粘到一条临时笔记里。
2. `Cmd+P` → `Create new Canvas`，按主题命名：「Transformer 架构知识地图」「注意力机制研究全景」，你的领域怎么叫就怎么叫。
3. 一张一张拖过去，按它是什么来摆。基础概念放底部或左侧，应用方法放顶部或右侧，衍生技术放中间，相关的子话题聚在各自区域。

剩下的交给箭头：「基于」「影响」「反驳」「扩展」。这四个词 Graph View 画不出来。

## 同样十一个页面，摆开之后

你最近在读 DeepSeek。几篇论文和文章摄入完，Wiki 里留下这些页面：

- DeepSeek（公司实体）
- Mixture of Experts（概念）
- Multi-head Latent Attention（概念）
- DeepSeekMoE Architecture（概念）
- DeepSeek V2（模型实体）
- DeepSeek V3（模型实体）
- DeepSeek R1（模型实体）
- Reinforcement Learning from Human Feedback（概念）
- Inference Optimization（概念）
- Caching Strategies（概念）
- Model Distillation（概念）

Graph View 显示十一个节点和它们之间的边。准确，也太挤。

放到 Canvas 上，它们变成这样：

```
第一行：          DeepSeek V2    DeepSeek V3    DeepSeek R1
                 （模型）        （模型）        （模型）

第二行：          MoE ──────→ Multi-head Latent Attention ──────→ Inference Optimization
                 （架构）          （创新）                         （应用）

第三行：          RLHF ───→ Distillation ───→ Caching
                 （训练）      （压缩）          （部署）
```

位置在做边做不到的事。类型来自位置：模型一行，架构一行，训练方法一行，一张卡片都不用读。方向来自箭头：Multi-head Latent Attention 指向 Inference Optimization，因为那个优化能成立，靠的正是这项创新；RLHF 指向 Distillation，因为只有 RLHF 产出的模型才会被拿去蒸馏。而 Multi-head Latent Attention 在正中，连线最多，这一句说的是：它是 DeepSeek 这条线里的关键创新。同一件事，Graph View 画出来只是「这个节点边很多」。Canvas 靠把它摆在中间说出来。

## 卡片还能装什么

选中相关卡片按 `Cmd+G`，得到一个带彩色边框和标签的分组。一个主题一种颜色省事：蓝的架构，绿的训练方法，橙的部署。

纯文本卡片装模型不会写的东西。「这个方法在长上下文检索任务上应该很有效，需要试试。」

图片同理。论文里的架构图或截图拖进来，摆在描述它的那一页旁边，两边都更好用。

没规定一个主题只能有一张画布。注意力方法一张，部署基础设施一张，它们引用的页面重叠，讲的是同一份知识的不同故事。

`[[wiki-links]]` 在卡片正文里也能用，点一下就打开那一页；Wiki 页面反过来也能链到 Canvas 文件。布局和 vault 不再是两个地方。

## 五十个节点差不多是上限

| 方面 | Graph View | Canvas |
|------|-----------|--------|
| 最适合 | 快速概览、找孤立页面、发现聚类 | 深入理解、呈现结构、规划 |
| 布局 | 算法生成，每次打开都变 | 手动摆放，可持久，有意图 |
| 关系 | 无向边 | 带标签的有向箭头 |
| 分组 | 仅限颜色（局部图谱） | 空间位置和分组节点 |
| 注释 | 无 | 文本卡片、图片、链接 |
| 维护 | 自动（跟随 Wiki 更新） | 手动（需要手工整理） |
| 规模 | 任意大小 | 最适合 10-50 个节点 |
| 时间投入 | 零（自动渲染） | 每张 Canvas 15-30 分钟 |

用 Graph View 的时候，问题是「变了什么」：哪些页面是新的，有没有孤页，整体密到什么程度。它自己会渲染，不花时间。

用 Canvas 的时候，问题是「这个主题怎么运作」：谁依赖谁，什么是中心，什么在边上。这要花时间，每张画布 15 到 30 分钟，而节点数过了五十，手工摆就不划算了。

最后两个都要。Graph View 是雷达。Canvas 是地图。

## 存下来的查询落在这里

两个功能接得上。

为一个主题查一次 Wiki，拿到一份综述，存下来，再把新页面拖到画布上它该在的位置。画布上于是出现了新的组织，Wiki 那边也已经把它编进索引，等下一次查询。

画布装的是模型说不出来的组织方式。模型装的是画布会漏掉的连接。

下一篇是[动手实践（六）：打通 Zotero 到 Wiki](/zh/blog/posts/zotero-pdf-integration)，从 Zotero 到 Obsidian 再到 LLM Wiki 的完整链路。插件在 [GitHub](https://github.com/green-dalii/obsidian-llm-wiki)。
