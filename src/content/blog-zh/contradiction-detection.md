---
title: "深入解析（4）：两个来源给出两个数字"
description: "两个来源、两个数值。矛盾检测比的是什么，报告长什么样，三条处理路径各自要付什么代价。"
date: 2026-05-23
tags: ["深入解析"]
series: "inside-the-system"
related: ["smart-fix-all", "auto-maintenance", "schema-layer-deep-dive"]
---

2024 年 5 月，DeepSeek V2 发布，互联网上一半人说它有 2360 亿参数，另一半人说它是混合专家模型，每个 token 只激活 210 亿。

两个数字都是对的。

但只要提取器一次只读一个来源，这两个数字就都留不住。实体页上会同时挂着两个值，而且没有任何一行字说明哪个值来自哪一份材料。

矛盾检测（v1.8.0）就是把这件事挑出来的那道检查。它按顺序做两件事：找出两个来源对同一个属性说法不一致的地方，把这些地方整理成一份你能动手处理的报告。它不判断哪个值对。那还是你的事。

## 日期、数字、描述

最常见的是日期。同一件事，两份记录，其中一份写得粗一档。

| 实体 | 属性 | 来源 A | 来源 B |
|------|------|--------|--------|
| GPT-4 | 发布日期 | 2023-03-14 | 2023 年 3 月 |
| Llama 2 | 发布日期 | 2023-07-18 | 2023 年夏季 |

GPT-4 是好处理的那种。都标准化成 ISO 8601 之后，「2023-03-14」和「2023 年 3 月」算一致——月级精度默认给 30 天阈值，够它们通过。Llama 2 不好处理：「2023-07-18」和「2023 年夏季」可能差好几周，天级精度的阈值是 1 天。只写到月份的来源，给的信息本来就比写到日的少，比较的时候得把这个算进去。

数字用容差比，不用相等。

| 实体 | 属性 | 来源 A | 来源 B |
|------|------|--------|--------|
| Gemini 1.5 Pro | 上下文窗口 | 1,000,000 tokens | 2,000,000 tokens |
| Mistral 7B | 参数量 | 7.3B | 7B |

100 万对 200 万是真冲突：同一个属性，同一类值，差了一倍。7.3B 对 7B 是四舍五入，73 亿被某个来源写成了 70 亿。写下 7B 的那个来源大概并不在意。默认容差是参数和数量 10%，比率和百分比 2 个百分点。低于容差的差异只记录，不标记。

第三类没有共同单位。

| 实体 | 属性 | 来源 A | 来源 B |
|------|------|--------|--------|
| Claude 3 Opus | 架构 | 新颖的 Transformer 变体 | 标准仅解码器 Transformer |
| RAG | 有效性 | 知识任务的最先进方法 | 受检索质量限制 |

Claude 3 Opus 的架构到底算新颖还是标准？两段描述都在说架构，算术分不出对错。

于是先由确定性匹配器找对立的关键词对：「新颖」对「标准」，「最先进」对「有限」，「突破性」对「增量式」。只有它找到候选，可选的 LLM 比较器才会去读两段描述，判断它们是不是在表达相反的主张。关键词对是粗糙的，而且要的就是粗糙。匹配器的任务是把候选削小，削到值得花 token 为止。

那一步是矛盾检测里唯一花 token 的地方，而且有上限。默认十次检查，每次约 500 到 1,000 个 token，顶格约 10,000 个 token，按服务商不同是 $0.01 到 $0.03。

## 不花钱的那一趟，跟着每次巡检跑

确定性那一趟总会跑：Periodic Lint 期间（见[《日常维护（三）》](/zh/blog/posts/auto-maintenance/)），以及你从命令面板执行 Check Contradictions 的时候。它用别名解析把实体页按规范名分组，取出每个出现在多个页面上的属性，按类型比较，生成一份初步报告。

别名解析干的活比看上去多。没有它，一个名字的两种写法就是两个实体，而两个实体之间不可能有矛盾。

1,000 页的 Wiki 上，两到四秒。不发 API 请求。不花 token。

## 第二趟只问模型一个问题

对每一个定性冲突候选，系统让模型复述两段描述，确认它们说的是同一个方面，把关系归为确认、矛盾或正交，给一个低/中/高置信度，再给一段能调和双方的文字。它只在匹配器已经找到候选时才触发，而且有速率限制，候选再多也不会冒出一张意外的账单。

正交指两边本来就在说不同的方面。这个分类能让你免于去「修」一场并不存在的冲突。

```yaml
contradiction_detection:
  llm_assisted:
    enabled: true
    max_qualitative_checks: 10
    model: auto  # 使用默认提取模型
    confidence_threshold: medium
```

`max_qualitative_checks` 是刹车。来源确实值得多查就调高。想先看账单，就留在 10。

## 报告长什么样

```
Contradiction Report — 2026-06-01
===================================

Entity: GPT-4
  1. release_date: "2023-03-14" vs "March 14, 2023"
     Status: MINOR（同一天，不同格式）
     Resolution: 自动合并为 2023-03-14

Entity: Gemini 1.5 Pro
  1. context_window: "1,000,000" vs "2,000,000"
     Sources: paper-v3.md vs blog-post.md
     Status: CONFLICT
     Suggested action: 核查原始来源；一个可能引用的是标准
     上下文窗口，另一个包含扩展上下文

Entity: Claude 3 Opus
  1. architecture: "Novel transformer variant" vs "Standard decoder-only"
     Sources: tech-review.md vs architecture-notes.md
     Status: QUALITATIVE_CONFLICT
     Confidence: HIGH
     Suggested action: 核查两个来源，判断哪个描述
     更准确，或注明该架构是标准仅解码器设计的一个新颖变体
```

报告写到 `wiki/log.md`，也显示在插件的矛盾查看器里。每一条都带严重程度（MINOR、CONFLICT、QUALITATIVE_CONFLICT）和一个建议动作。MINOR 一档只说明写法不同，不值得你打开任何一个文件。报告里那条 GPT-4 是放给你看的：格式不同不算冲突，它已经被自动合并了。

## 自己改、问模型，或者先挂着

手动修正最可靠。打开来源笔记，判断哪个更权威，直接去 `wiki/entities/` 下改那个属性，下一次扫描会确认冲突消失。适合你能核实的事实，也适合一边明显比另一边可靠的时候。三条路里，只有这一条走完你会真的相信那个值。

对单个实体执行 Resolve Contradiction，插件会把冲突的取值和来源摘录发给模型，拿回一份带推理的建议。你接受、拒绝或修改。

局限说清楚：它只能看见你 Wiki 里的东西。两个来源都错，它会把两个错误调和成一个很有把握的错误。这是调和工具，不是事实核查工具。

第三种是先挂着。条目留在报告里，状态标成 WONT_FIX，后面的扫描不再提，除非出现新的冲突数据。两个来源都不权威时、冲突不影响你用这个页面时、打算以后再看又不想天天被通知时，这是对的答案。一份全是「我已经决定就这样了」的报告，是一份你不会再打开的报告。

## 少制造一些矛盾

先排优先级。匹配器发现两个值、其中一个来源优先级更高时，采用高优先级那个，并把冲突记成 NOTE 而不是 CONFLICT。

```yaml
sources:
  - path: papers/
    priority: 10
  - path: blog_posts/
    priority: 5
  - path: notes/
    priority: 1
```

名字先对上，值才有得比。一个来源写「Geoffrey Hinton」，另一个写「G. Hinton」，两个页面永远碰不到一起。变体写在 [Schema 层](/zh/blog/posts/schema-layer-deep-dive/)的别名规则里。

来源类型值得记：研究论文、博客文章、文档、个人笔记。报告里会带上它，多数时候不用打开文件就知道该信哪一边。

批量摄入之后，扫一眼 `wiki/log.md` 里关于实体重叠的警告。现在改六条，比以后解四十个冲突便宜。

容差得按领域定。讲古罗马的 Wiki 需要的日期窗口，比讲 API 版本的软件文档宽得多。

```yaml
contradiction_detection:
  tolerance:
    date_days: 30
    numerical_percent: 10
    percentage_points: 2
```

## 其余的设置项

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

`reporting` 下那几项决定报告有多长。`run_on_lint` 决定这趟便宜的检查要不要进定期巡检。`max_contradictions_per_entity` 防止一个提取质量很差的页面把报告占满。`log_to_file` 把报告写进 `wiki/log.md`。

## 先结构，后内容

Smart Fix All（v1.7.11）处理结构问题：重复页面、死链、孤立页面、空页面。矛盾检测处理内容问题。顺序是前者先、后者后。

结构修好，内容才好查。两个都是 lint 检查，都产出一份能照着做的报告，都能从命令面板触发，也都能接进 Periodic Lint。它们回答的是两个问题：这个 Wiki 结构上成不成形，内容上自不自洽。

这些内容最初是怎么被提取出来的，是下一篇的事：[深入解析（5）：五个 YAML 文件决定提取什么](/zh/blog/posts/schema-layer-deep-dive/)。一个贴合你领域的 Schema，能在矛盾出现之前挡掉一部分。

源码在 [GitHub](https://github.com/green-dalii/obsidian-llm-wiki)。
