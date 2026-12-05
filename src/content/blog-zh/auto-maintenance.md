---
title: "维护（3）：笔记库每四小时自己检查一遍"
description: "你看不见的时候，监听器、每四小时一次的巡检、启动时的分诊在替你盯着库。各自花多少资源，什么时候该调。"
date: 2026-05-11
tags: ["实践指南"]
series: "maintenance"
related: ["smart-fix-all", "contradiction-detection", "v123-graph-engine-ai-sdk"]
---

早上打开 Obsidian，47 条 Lint 警告。昨晚什么都没有坏，我只是关掉了电脑。

这些警告是两周里一点点攒起来的。两个来源重叠，冒出一个重复页面。上周改过名的笔记留下一条死链。一个页面没有任何入链，飘在图外面。某次提取中途失败，留下一个空页面梗概。

这跟自律没关系。两周就够。两周里你没有做错任何事。一个活着的库，在两次整理之间就是这样：来源在变，页面在改名，新材料一批一批进来。

在 500 页的 Wiki 上，手动补上这些大约十分钟：记得去跑 Lint，读那份报告，一条一条改。所以你会一直拖到警告大到没法忽略。

自动维护（v1.4.0）干的就是替你一直盯着的那份活。三层，三个时间尺度：一层盯着每一次保存，一层按计划扫一遍，一层在启动时跑。它们不冗余，差别在于知道多少、多久看一次。

## 监听器在你保存三秒后动

File Watcher 盯着 `sources/` 和 `wiki/`。来源改了，重新摄入；`wiki/` 下的改动触发死链和孤立页面的重扫；新文件按落在哪个目录决定是摄入还是校验链接。

```yaml
auto_maintenance:
  file_watcher:
    enabled: true
    watch_sources: true
    watch_wiki: true
    delay_ms: 3000
    debounce: true
    exclude_patterns:
      - "*.tmp"
      - ".DS_Store"
      - "_draft_*"
```

`delay_ms: 3000` 表示最后一次变更之后等三秒，批量编辑因此只产生一次操作，而不是十几次。`debounce` 把连续的变化并成一次触发。排除列表里的临时文件、`.DS_Store` 和草稿不会触发任何操作。

留着别关。它听的是操作系统级的文件事件（macOS 的 fsevents、Linux 的 inotify、Windows 的 ReadDirectoryChanges），不是轮询，空闲开销接近于零。例外是超大的库加上正在用电池：这时重新摄入的峰值值得避开。

## 每四小时扫一遍的那次

Periodic Lint 是彻底的那一层：重复、死链、孤立页面、空页面、缺失别名、被污染的页面名，一趟全过。它不盯着某个事件，它只是把库看一遍。它比监听器慢，也比监听器知道得多。

默认每 4 小时一次，可以配 30 分钟到 24 小时，也可以完全手动。

| 检查项 | 发现什么 | 平均扫描时间（1K 页面） |
|--------|----------|------------------------|
| 重复页面 | 内容相似度超过 80% 的页面 | 2–4 秒 |
| 死链 | 指向不存在页面的 `[[wiki-links]]` | <1 秒 |
| 孤立页面 | 零入链的页面 | <1 秒 |
| 空页面 | 无提取内容的页面 | <1 秒 |
| 缺失别名 | 缺少必要别名字段的实体 | <1 秒 |
| 受污染页面 | 页面名称中的文件夹前缀污染 | <1 秒 |

```yaml
auto_maintenance:
  periodic_lint:
    enabled: true
    interval_hours: 4
    run_on_startup: true
    auto_report: true
    checks:
      - duplicates
      - dead_links
      - orphans
      - empty_pages
      - missing_aliases
      - polluted_pages
```

这六项里五项一秒内结束。让它从毫秒变成两到四秒的是重复页面那一项。

两个设置值得动。一天摄入好几次，或者这个库是几个人共用的，把 `interval_hours` 设成 1 或 2，你不会感觉到。几周没加新来源，一天一次就够。

## 启动时那次分诊

Startup Health Check 不是扫描，也不是清理。它只回答一个问题：现在有没有东西是坏的。它看四件事。顶层 `wiki/index.md` 里的死链。最近改过的页面里引用了、却并不存在的实体页。Schema 校验错误。上一次会话没跑完的提取，记录在 `wiki/log.md` 里。

出问题就弹一条通知，带摘要和一个 Run Full Lint 按钮。

```yaml
auto_maintenance:
  startup_health_check:
    enabled: true
    show_toast: true
    include_schema_validation: true
    max_reported_issues: 5
```

再大的库也在 500ms 内完成：它只采样关键路径，不逐页扫，报也只报影响最大的几条。

留着别关。

你感觉不到它的开销，而启动时抓到一处 Schema 损坏，能让你少一整天「这库怎么感觉不对」的疑惑。

## 一个重复页面是怎么被抓到的

1. 你改了一条来源笔记。监听器看到，等三秒，重新摄入。
2. 摄入完成。新的提取和已有实体页重叠，重复出现了。监听器不管，重复不是它的活。
3. 四小时后 Periodic Lint 跑起来，找到这个重复，写进报告。通知徽章出现。
4. 你晚上关掉 Obsidian。第二天早上启动检查看到那条没处理的重复，弹出「发现 1 个重复页面。运行 Full Lint 查看详情。」
5. 你打开 Smart Fix All（v1.7.11），点一下。重复被合并，合并引起的死链被修，孤立页面检查自动跑。

每一层做自己最擅长的那件事。监听器快而浅。Periodic Lint 深但按计划。启动检查两样都不是，这正是它的用处：提醒你。

这一整串里没有一步需要你记住什么。

## 它占你多少资源

空闲时监听器 0.1% CPU。一次变更触发重新摄入，会短暂升到 1–2%，持续 2 到 5 秒。1,000 页的 Wiki 完整扫一遍要 3 到 8 秒，约 5% CPU，跑在后台线程上，Obsidian 不卡。启动检查 100 到 500ms，CPU 低于 1%，通常在 Obsidian 自己启动完成之前就结束了。

这些数字不必背，知道量级就够。一整天的累计 CPU 时间不到 30 秒。默认值是按 95% 的情况调的，而这些数字小到，说实话，每一层都该开着。

## 发现不等于修复

| 系统 | 职责 | 时机 |
|------|------|------|
| File Watcher | 即时检测变更 | 文件变更后数秒 |
| Periodic Lint | 全面检测 | 每 4 小时 |
| Startup Health Check | 开机快速诊断 | Obsidian 启动时 |
| Smart Fix All | 一次性修复所有问题 | 按需触发 |

自动维护负责发现和报告，Smart Fix All 负责修。前者是仪表盘，后者是那个按钮。一个看，一个写，谁也不猜对方的活。两个都开着（v1.4.0+ 和 v1.7.11+），循环是这样：问题被检出，你收到一个数量和严重程度，然后要么跑 Smart Fix All，要么打开 Lint 报告一条条看。

## 按库的大小配

### 100 页以下

```yaml
auto_maintenance:
  file_watcher:
    enabled: true
    delay_ms: 1000
  periodic_lint:
    enabled: true
    interval_hours: 8
  startup_health_check:
    enabled: true
```

### 100 到 1,000 页

```yaml
auto_maintenance:
  file_watcher:
    enabled: true
    delay_ms: 3000
    debounce: true
  periodic_lint:
    enabled: true
    interval_hours: 4
    run_on_startup: true
  startup_health_check:
    enabled: true
    max_reported_issues: 5
```

### 1,000 页以上

```yaml
auto_maintenance:
  file_watcher:
    enabled: true
    delay_ms: 5000
    debounce: true
    exclude_patterns:
      - "*.tmp"
      - "_backup_*"
  periodic_lint:
    enabled: true
    interval_hours: 2
    run_on_startup: false
    checks:
      - duplicates
      - dead_links
      - orphans
      - empty_pages
  startup_health_check:
    enabled: true
    show_toast: true
    include_schema_validation: true
    max_reported_issues: 10
```

大库要把监听延迟调高，免得批量操作中途触发重新摄入。Periodic Lint 只留那四项影响最大的检查，`run_on_startup` 关掉，第一次扫描就不会跟 Obsidian 自己的启动抢资源。

小库大部分不用动。100 页以下那一档只动两处：监听延迟压到 1 秒，巡检放到 8 小时，其余全是默认值。

问题真的堆起来了，[Smart Fix All](/zh/blog/posts/smart-fix-all) 一次点击按因果顺序修完，并给出动了什么的报告。源码在 [GitHub](https://github.com/green-dalii/obsidian-llm-wiki)。
