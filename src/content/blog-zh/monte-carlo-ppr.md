---
title: "深入解析（6）：为什么我们「采样」而不是「求解」——v1.23 的蒙特卡洛个性化 PageRank"
description: "Karpathy LLM Wiki v1.23 的图引擎怎么用蒙特卡洛个性化 PageRank，在常数时间内走一遍你的 [[wiki-link]] 图，以及为什么 2,000 页的库每次查询和 200 页一样快。"
date: 2026-07-04
tags: ["深入解析"]
series: "inside-the-system"
related: ["v123-graph-engine-ai-sdk", "schema-layer-deep-dive", "modular-architecture", "faster-ingestion"]
---

这是 *Inside the System* 系列的第六篇。前面几篇走过模块化重构、模型选择、摄入延迟、矛盾检测、Schema 提取；这一篇只打开一个模块的盖子：它为什么这样设计，哪里看着贵其实不贵，哪里看着便宜其实不便宜。今天的模块是 v1.23.0 的图引擎，具体说是驱动 Hub 识别、链接区分度、查询检索的那段蒙特卡洛个性化 PageRank 基元。

如果你只想看讲给用户听的那一版，请读[Announcement: v1.23 — Link Graphs as a Search Index](/zh/blog/posts/v123-graph-engine-ai-sdk)。本文假设你愿意在一个 100 行 TypeScript 文件里待上 15 分钟。

## 一个算法背后的三件事

v1.23.0 设计时我们做的决定，是把三个跟检索有关的问题收到同一个蒙特卡洛基元上：

1. **查询时的页面排序**——「哪十个页面与这条查询最相关？」（替代 v1.22 的关键词匹配上限）
2. **枢纽（Hub）识别**——「哪些页面被很多其他页面链接？它们就是中心节点。」（关闭 Issue #117）
3. **链接区分度评分**——「Hub 页面 `## Related` 区里的这些 `[[link]]`，是真的在说不同的事，还是只是从不同路径指向同一片邻近区？」（关闭 Issue #157 / #175）

这个决定的源头是 [Discussion #235](https://github.com/green-dalii/obsidian-llm-wiki/discussions/235)：三位工程师在公开讨论里推了四天，@DocTpoint 提出蒙特卡洛 PPR，让「top-k 检索每次查询成本恒定」真的成立。

收敛的结果很干净。一个 `personalizedPageRank(graph, seed, options)` 函数。核心代码约 80 行。Hub 识别约 50 行。替代每次查询 LLM 调用的 section 提取器约 30 行。上面每个调用方都从同一个基元读信号。

本文是那三个 commit 的长篇展开版。

## 个性化 PageRank 到底在做什么

经典 PageRank（Brin & Page, 1998）给有向图里每个节点分配一个标量——随机游走下的平稳分布。每一步以 `damping` 的概率 *瞬移* 到一个全局均匀随机的节点，否则走一条随机的出边。图里每条链接都算数，这个向量是 Web 上第一个基于特征向量的排序。

个性化 PageRank（Haveliwala, 2002，*Topic-Sensitive PageRank*）把均匀的瞬移分布换成 *面向 seed* 的分布：以 `damping` 的概率瞬移回某个选定的 seed 节点，否则走一条随机出边。得到的是一张节点上的概率分布，其中 seed 在图能连到的范围里比别的节点「更近」。Haveliwala 证明它在数学上等价于「面向主题的引文分析」——用 Garfield 的话说：「这个领域是关于什么的？」

对我们来说，实用的问题从来不是「整张图长什么样？」（那是经典 PageRank），而是「跟*这条用户查询*相关的是什么？」——而 PPR 个性化的，正是这个查询 seed。

## 传统做法怎么算

如果你看过 PageRank 教程，你一定见过这个公式：

$$\mathbf{r}^{(t+1)} = (1 - d) M \mathbf{r}^{(t)} + d \mathbf{p}$$

其中 `M` 是行归一化的邻接矩阵，`d` 是 damping 因子，`p` 是瞬移分布（PPR 即 seed 向量）。对 `r` 迭代直到收敛（典型地以 L1 范数小于 `1e-6`），然后读出平稳分布。

这就是**幂迭代**。能跑，确定性。它在图检索里有几项代价，只是你不在意：

| 维度 | 幂迭代 | 对我们的影响 |
|---|---|---|
| 单次查询复杂度 | O(50 × (V + E)) | 50 次扫描全部节点和边，直到收敛 |
| 内存占用 | O(V + E) | 整个邻接矩阵都得有个地方放 |
| 确定性 | 精确 | 返回 *真实的* 平稳分布 |

对一个 2,000 页、约 12,000 条边的库，一次查询就是 100,000 次边操作，而且每次查询整张邻接矩阵都得驻留内存。对一个 10,000 页、约 60,000 条边的库，就是 500,000。成本随库变大而涨，于是你感知到的 Query Wiki 延迟，就成了「你学了多久」的函数，而不是「你想找什么」的函数。方向反了。

## 为什么我们“采样”而不是“求解”

[Fogaras 等人, 2005，*Towards Scaling Fully Personalized PageRank*](https://www-cs.stanford.edu/tdang/papers/fogaras05ppr.pdf) 这篇论文引入的思路，正是我们采用的。@DocTpoint 在 [#235](https://github.com/green-dalii/obsidian-llm-wiki/discussions/235) 里总结得很干脆：

> 对于 top-k 检索，我们不需要平稳分布。我们需要知道哪些页面被游走访问得最多。*采样* 游走，而不是求解。

算法：

```
对 K 条游走，每条长度 L：
  从 seed 出发。
  每一步：
    以 damping 概率：瞬移回 seed。
    以 (1 - damping) 概率：走一条均匀随机的出边。
    记录落点。
聚合访问次数，归一化到概率，排序。
```

这就是**蒙特卡洛个性化 PageRank**，它有一个让 v1.23 决策变得轻而易举的性质：

**成本是 O(K × L)，与 |V| 无关。**

200 页的库和 2,000 页的库，每次查询成本一样，因为我们从不遍历整张图，只是走进去。每次查询的浮点运算，主要花在 `K × L` 次 RNG 采样和 seed 出边的数组查找上，跟有多少我们永远踏不进去的节点无关。

在我们最终调好的参数下——`K = 3,000` 条游走，`L = 20` 步，`damping = 0.05`——每查询成本约为 500,000 次浮点运算（见 [REAL_VAULT_EVAL.md](https://github.com/green-dalii/obsidian-llm-wiki/blob/main/src/__tests__/fixtures/wikis/sample-50page/REAL_VAULT_EVAL.md)）。这个数字不会随库变大，直到库大到 walker 在 20 步内走不到 seed 附近为止。

随算法附带三个在幂迭代下都不成立的性质。这些很重要：

1. **它是一个排序器，不是判定器。** 输出是页面按访问频率排出来的相对顺序。如果两页得分是 `0.21` 和 `0.18`，别把它们当成「正确的概率」——该理解成「页面 A 被 walker 访问得比 B 多」。
2. **它是随机的。** 同一张图上，同一条查询跑两次，排序会略有不同。top-k 不在乎这点，长尾上的细微差异在乎。
3. **它假设游走长度内的遍历性（ergodicity）。** 如果 seed 附近要 50 步随机游走才走得完，而 `L = 20`，walker 还没到深处就死了。步长是个超参数，也是用户把库建得很稠密时，最可能反过来咬我们的那一个。

v1.23.0 调优下来，`L = 20` 在 100–2,000 页的库上是最好的点。`L = 40` 反而退步——见下方的调优表。

## 一百行做到这件事

下面是 v1.23 的 PPR 核心函数，取自 [`src/core/monte-carlo-ppr.ts`](https://github.com/green-dalii/obsidian-llm-wiki/blob/main/src/core/monte-carlo-ppr.ts)（这一版去掉了注释，只留函数做了什么）：

```typescript
export function personalizedPageRank(
  graph: Graph,
  seed: string,
  options: PPROptions = {},
): Map<string, number> {
  if (!graph.nodes.includes(seed)) return new Map();

  const numWalks = options.numWalks ?? 3000;
  const maxSteps = options.maxSteps ?? 50;
  const damping  = options.damping ?? 0.05;
  const rng      = options.rng ?? Math.random;

  const visitCounts = new Map<string, number>();
  visitCounts.set(seed, numWalks); // 每条游走从 seed 出发

  for (let walk = 0; walk < numWalks; walk++) {
    let current = seed;
    for (let step = 0; step < maxSteps; step++) {
      // 以 damping 概率瞬移回 seed。
      if (rng() < damping) {
        current = seed;
        visitCounts.set(current, (visitCounts.get(current) ?? 0) + 1);
        continue;
      }
      // 否则走一条随机出边。
      const outgoing = graph.edges.get(current);
      if (!outgoing || outgoing.length === 0) {
        // 死胡同：瞬移回 seed（Haveliwala 2002 dead-end 规则）
        current = seed;
        visitCounts.set(current, (visitCounts.get(current) ?? 0) + 1);
        continue;
      }
      const next = outgoing[Math.floor(rng() * outgoing.length)];
      current = next;
      visitCounts.set(current, (visitCounts.get(current) ?? 0) + 1);
    }
  }

  // 归一化到概率（访问次数 / 总记录访问）
  let total = 0;
  for (const count of visitCounts.values()) total += count;

  const result = new Map<string, number>();
  if (total === 0) return result;
  for (const [node, count] of visitCounts) {
    result.set(node, count / total);
  }
  return result;
}
```

三点要点：

死胡同处理：节点没有出边时，walker 瞬移回 seed（Haveliwala 2002 的「dead-end」规则）。没有这个机制，一个写了 `Sources.md`、自己却零入边的页面会把 walker 永远困住。我们重新瞬移并继续，而不是终止这条游走——所以走到死胡同，不会把图的其余部分一起拖住。

预置的 seed 访问次数：`visitCounts.set(seed, numWalks)` 记下每条游走都从 seed 起头。这样 seed 本身在输出里排第一，而不是被摊到其余访问里。没有它，seed 只会拿到 `K × damping` 次瞬移落点的访问，高 damping 下就会出现偏差。

公开 API 里没有可种子化的 RNG：测试通过 `options.rng` 注入一个 [mulberry32](https://stackoverflow.com/a/47593316) PRNG，好让结果确定。生产调用省略它，用 `Math.random` 就行。这个改动落地时 commit 里写得很直白：top-k 不在乎采样噪声；为了让排序更稳而向生产调用方收「确定性」这笔税，不划算。

## 怎么调到 R@5 = 23.8%

调优在一个 2,142 页的真实库上跑，leave-one-out 评测，3,473 个顶点、12,158 条边。（这个库本身没有提交——贡献时的隐私立场不允许公开真实库数据；我们只拿它调参，之后把源文件删了。评测方法文件和合成的 CC0 50 页 fixture 放在测试 fixtures 目录下。）

跑了 6 轮迭代，关键的几行在表尾：

| 迭代 | damping | numWalks | walkLength | R@5    | R@10   |
|-------|---------|----------|------------|--------|--------|
| BASE  | 0.15    | 1000     | 20         | 21.5%  | 37.2%  |
| T1    | 0.05    | 1000     | 20         | 23.1%  | 38.3%  |
| T2    | 0.05    | 3000     | 20         | 23.6%  | 39.0%  |
| **T3** | **0.05** | **3000** | **20**     | **23.8%** | **39.6%** |
| T4    | 0.05    | 3000     | 40         | 22.4%  | 38.1%  |
| T5    | 0.02    | 3000     | 20         | 22.9%  | 38.4%  |
| T6    | 0.05    | 5000     | 20         | 23.7%  | 39.5%  |

这些数字里，三件事值得说。

damping 是收益最大的一个旋钮：从 `0.15` 降到 `0.05`（T1），一次就换回 R@5 +1.6pp、R@10 +1.1pp。道理很直：damping 越低，walker 越多时间在跟着图走，被拽回 seed 的时间越少。seed 拿到的直接权重变少，但 *周边* 更容易被走到——而 top-k 检索要的相关页面，就住在周边。我们最初在 damping 上偏保守（数值高感觉更「个性化」），实测下来，对默认的 seed 集合行为，低 damping 在每个维度上都更好。

游走数很快就撞上边际收益递减：T2（walks: 3000）对 T6（walks: 5000），多花 67% 的 RNG 采样，只换回 0.1pp R@5。不值。T3 是饱和点，也就是我们选的默认值。

游走长度是那种「库一变大就反咬」的旋钮：`L` 从 20 加到 40，R@5 反而退了 1.4pp。这是所有结果里最反直觉的一条。机制很清楚：游走越长，walker 走得越远，跑到边缘页面上，跟 seed 真正的周边抢访问次数。seed 自己的次数还高（预置过），但 *第二梯队* 那些相关页面被掺进了噪声。在我们观察到的库里，20 步够走随机方向的 3–4 跳，差不多就是一个相关周边的范围。

给下一个版本调优的人留一句话：**别只是给算法堆算力。** 加长游走不是「更彻底」，它带来更多噪声。

## 三个调用方

### 1. Hub 识别（Issue #117）

[`src/core/hub-detection.ts`](https://github.com/green-dalii/obsidian-llm-wiki/blob/main/src/core/hub-detection.ts) 把 PPR 包了一层。签名是 `detectHubs(graph, options?): Hub[]`。

这个算法来自设计讨论里的一个问题：「为什么不只用入度（in-degree）？」纯入度回答的是「过去被链接得最多的页面」，静态。从查询 seed 出发的 PPR 回答的是「*当下* 跟这条查询最相关的页面」，动态。两个不同的信号。而对 *这条* 查询，真正算 Hub 的，是两个信号都指向的那个。

```typescript
const composite = pprScores
  ? (normIn + normPpr) / 2      // 等权重，两个信号都存在
  : normIn;                     // 没有 PPR 跑时 100% 入度
```

有 PPR（也就是给了查询 seed）时等权重（50），否则纯入度。`isHub` 用 composite 得分的 70% 分位数做阈值——够保守，能把中心页面标出来，又不会把中等链接的节点标过头。

故意没做的东西：基于聚类系数的 Hub *退役*（Haveliwala 聚类 × 出度阈值）本来在初版设计里，被推到了 v1.24.0。理由：退役只在 tag inference 里有用，而 tag inference 是 v1.24.0+ 的工作；没有调用方就先上线退役，会是一段没人用的代码。

### 2. 链接区分度（Issue #157 / #175）

这个调用方最让人意外。「区分度」问的是：Hub 页面 `## Related` 区里的这些 `[[link]]`，*真的* 在说不同的事吗？

[`src/core/hub-link-distinctiveness.ts`](https://github.com/green-dalii/obsidian-llm-wiki/blob/main/src/core/hub-link-distinctiveness.ts) 靠检查 *每一对* 相关目标之间能不能通过图互相走到，来回答这个问题。两个目标短游走就能互达，说明冗余——它们给 Hub 提供的信息是重叠的。互不可达的两个目标，提供的则是不同的侧面。

```typescript
for (const t of relatedTargets) {
  let total = 0;
  for (const u of relatedTargets) {
    if (t === u) continue;
    const ppr = personalizedPageRank(graph, u, options);  // 以 u 为 seed
    total += ppr.get(t) ?? 0;                              // t 在 u 的视野下可见度
  }
  const meanRedundancy = total / (relatedTargets.length - 1);
  redundancyByTarget.set(t, meanRedundancy);
}
const distinctiveness = 1 - redundancy / max(redundancy);
```

成本是 O(hubs × targets²) 次 PPR 运行，默认每次 500 步游走。典型 5–10 个 hub × 5–10 个目标 ≈ 250 次 PPR，实测 ~50ms。这个开销可以接受，因为它跑在周期性后台 Lint 里，不在查询时刻。

输出是每个目标的 `distinctivenessScore`（区间 [0,1]），以及 Hub 级别的建议：`strip`（平均区分度低 → 冗余）、`review`（边界）、`keep`。Lint 把它做成一个菜单项，让用户自己决定要不要真的删掉冗余链接。我们不自动删——这要拿用户的笔记做判断，而判断归用户。

### 3. 查询时检索（Discussion #235 Q3）

这是用户真正感觉得到的那个调用方。`ppr-cascade` 模块（[`src/core/ppr-cascade.ts`](https://github.com/green-dalii/obsidian-llm-wiki/blob/main/src/core/ppr-cascade.ts)）是一条三档级联（cascade）：

```mermaid
graph TB
    Q["pprCascade(query)"] ==> G{"Graph<br/>mature?<br/>(|V|, |E|, density,<br/>connectedness)"}
    G ==>|"否：稀疏库<br/>|V| < 30 或 |E| < 30"| A1["Arm 1: lex<br/>纯关键词匹配"]
    G ==>|"部分：中等密度<br/>或 LLM 语义选中种子"| A2["Arm 2: lex-seeded-ppr<br/>从前 3 lex 跑 PPR<br/>+ lex 合并"]
    G ==>|"是：成熟图<br/>|V| ≥ 30, |E| ≥ 30<br/>|E|/|V| ≥ 1.0<br/>连通片 &gt; 50%"| A3["Arm 3: graph-first-ppr"]
    A3 ==> S["从显式种子列表跑 PPR<br/>（LLM 选中优先，<br/>否则取 lex top-1）"]
    S ==> M["合并：max(lexScore, pprScore)"]
    M ==> R["降序排序<br/>取 topN=10"]
```

阈值都是 *内部常量*（`30 / 30 / 1.0 / 50%`），不是用户可调的设置。理由：调它们看的是成本曲线，是工程决策，不是用户偏好。库太小时，你要的不是一个「切回关键词模式」的开关——你要的是它看起来就是那个老的、靠得住的关键词模式，而你根本不用知道这回事。

cascade 返回 `PageMatch[]`，带 `arm: 'lex' | 'lex-seeded-ppr' | 'graph-first-ppr'`，让 UI 能把它显示出来。cascade 走 Arm 3 时，响应里会带一个小小的「Powered by graph-first PPR」角标——让 cascade 看得见，不是魔法。

## 蒙特卡洛 PPR 做不到的事

有两件事算法修不了，用大库之前你该知道。

新页面找不到：你刚创建的页面零入边，没人链它，walker 就从不在它上面起步。PPR 看不见没被链接的东西。查询时的兜底是：一条查询如果零 PPR 结果，就回退到 lex（Arm 1）——这能通过摘要文本看到那一页。但这也意味着新内容只能排在 `lex` 队尾，直到有人链它为止。v1.24 设计讨论里有 *source-revision awareness* 的讨论串，部分是为了应对这件事。

跨语言查询有不对称覆盖：PPR 走图；图就是你有的链接。如果你有三个英文页面谈同一个概念、两个中文页面谈同一个概念，它们之间又没有跨语言链接，那么从英文查询出发的 walker 只会走到英文那一簇。嵌入模型能靠向量相似度把两簇合一——但我们明确选择了默认不发嵌入。lex 档能部分缓解（CJK token 能匹配 CJK 页面的摘要，不依赖图），`schema/aliases.yaml` 里的多语言 alias 规则又提供一道离线的归一化步骤。如果你要在 wiki 这一层做跨语言，就先把跨语言 alias 在 schema 里配好，并且盯 lex 单独跑的长尾结果，而不是 PPR 的 top-10。

## 为什么不直接用嵌入

这是 @GioiaZheng 在 Discussion #235 提的反驳，它改变了 v1.23 的框架。PPR 不 *等价于* 嵌入，它是覆盖范围不同的另一种信号。

嵌入看到的是：跨整个语义空间的文本相似度，跟任何结构关系无关。它擅长跨语言、词汇漂移、新增页面。代价：每个库一份独立的向量索引（2,000 页约 12 MB），模型更新时要版本化和迁移，每次查询都要调一次 endpoint，而且不是每个支持的服务商都提供这种 endpoint。

PPR 看到的是：你的 `[[wiki-link]]` 图实际记下来的东西。它擅长「已被链接的」「摄入时被 LLM 判为相关的」「连通的」。代价：除了现有的 wiki 文件，没有任何按库的状态；除了本来就在做的摄入 LLM 调用，不依赖任何服务商；每次查询约 500K 次浮点运算。

v1.23 的架构决定：图能看见的时候，PPR 是 *默认* 排序器；图看不见的时候，嵌入是按需启用的富集。这个区分很关键。把两者当成同一回事——v1.23 最初的设计提案就是这么干的——是 @GioiaZheng 在讨论串里抓出来并改掉的。

具体到我们现在的状态：嵌入接在 cascade 里，作为冷启动查询（Arm 2、Arm 3 都返回不够多）的兜底。它们不在热路径上。到 v1.24 或 v1.25 这件事会变——Discussion #246 里有一条关于按需启用 embedding 富集的讨论——但这里的算法选择跟它无关。

## 它在真实库上的实测表现

公告文章（[v1.23 — Link Graphs as a Search Index](/zh/blog/posts/v123-graph-engine-ai-sdk)）里的数字直接来自上述调优：

- **Top-5 召回（R@5）：21.5% → 23.8%**，在 2,142 页真实库 leave-one-out 评测上。
- **Top-10 召回（R@10）：37.2% → 39.6%**。
- **参考对比：** [bge-m3](https://huggingface.co/BAAI/bge-m3)，一个 state-of-the-art 嵌入模型，在同一个库上。PPR 与 bge-m3 差距在采样噪声之内。
- **成本：** 约 500K 次浮点运算/查询。
- **延迟位置：** 跑在 Web Worker 中，Obsidian UI 永远不卡。

调优那个库「99.9% 是单连通分量」这一点，比页数更重要。PPR 在图真的是「图」的时候最好用——大多数页面几跳之内就能走到大多数别的页面。如果你的库有很长的断链尾巴（多个孤立笔记、平行项目从不互引），cascade 会温和地让那些页面回到 Arm 1 lex 模式。

## 对建更大库的用户意味着什么

三条能上手用的，都是从 cascade 的设计与调优里出来的：

1. **如果你的库不到 ~30 页或跨页链接少于 ~30 条，你在 lex 模式。** 没问题，你拿到的就是关键词匹配的结果。等库长大、开始交叉链接笔记（摄入会自动帮你做），cascade 就会升到 graph-first 模式。你不需要配什么。
2. **如果你建 2,000+ 页的库，每次查询成本保持常数。** 这是当初选这个算法的性质。幂迭代 PageRank 会随你加页面越来越贵；PPR 不会。用户这侧没有「按库大小收税」这回事。
3. **如果你建一个深聚类、各簇之间互不链接的库，你会得到 PPR 能排的簇，但簇与簇之间没有图上的桥。** 这是 PPR *帮不上忙* 的场景之一——也是 v1.24 设计空间里「source-revision awareness」和「embedding enrichment」要占的位置。

## 这段代码旁边是什么

如果你想读 v1.23 整体架构——AI-SDK v6 迁移、让 Anthropic/OpenAI/Google/Ollama/LM Studio 全部增量渲染的流式输出、多文件摄入选择器——请读 [Modular Architecture](/zh/blog/posts/modular-architecture) 和 [Announcement: v1.23 — Link Graphs as a Search Index](/zh/blog/posts/v123-graph-engine-ai-sdk)。

如果你想看公开讨论里是怎么选出这个算法的，[Discussion #235](https://github.com/green-dalii/obsidian-llm-wiki/discussions/235) 是这条讨论串。@DocTpoint 和 @GioiaZheng 的发言，最终塑造了现在的架构。

如果你想自己调参——只推荐给参与项目的资深用户——评测方法文件在 [`src/__tests__/fixtures/wikis/sample-50page/REAL_VAULT_EVAL.md`](https://github.com/green-dalii/obsidian-llm-wiki/blob/main/src/__tests__/fixtures/wikis/sample-50page/REAL_VAULT_EVAL.md)，评测脚本在 `/tmp/ppr-eval/`（未提交）。同目录下合成的 CC0 50 页 fixture 是已提交的，可以放心用于复现评测。

---

**参考文献**

- Brin, S. & Page, L. (1998). *The Anatomy of a Large-Scale Hypertextual Web Search Engine.*
- Haveliwala, T. (2002). *Topic-Sensitive PageRank: A Context-Sensitive Ranking Algorithm for Web Search.* [stanford.edu/~taherh/papers/topic-sensitive-pagerank.pdf](https://cs.stanford.edu/~taherh/papers/topic-sensitive-pagerank.pdf)
- Fogaras, D., Rácz, H., Csalogány, K. & Sarlós, T. (2005). *Towards Scaling Fully Personalized PageRank: Methods, Algorithms, and Lower Bounds.* [stanford.edu/tdang/papers/fogaras05ppr.pdf](https://www-cs.stanford.edu/tdang/papers/fogaras05ppr.pdf)
- Karpathy, A. (2026). *LLM Wiki.* [gist.github.com/karpathy/442a6bf555914893e9891c11519de94f](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)
- Discussion #235: *v1.23.0 Graph Engine* — [github.com/green-dalii/obsidian-llm-wiki/discussions/235](https://github.com/green-dalii/obsidian-llm-wiki/discussions/235)
- 模块源码：[monte-carlo-ppr.ts](https://github.com/green-dalii/obsidian-llm-wiki/blob/main/src/core/monte-carlo-ppr.ts)、[hub-detection.ts](https://github.com/green-dalii/obsidian-llm-wiki/blob/main/src/core/hub-detection.ts)、[hub-link-distinctiveness.ts](https://github.com/green-dalii/obsidian-llm-wiki/blob/main/src/core/hub-link-distinctiveness.ts)、[ppr-cascade.ts](https://github.com/green-dalii/obsidian-llm-wiki/blob/main/src/core/ppr-cascade.ts)
