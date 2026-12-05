---
title: "公告：许可证从 MIT 换成 Apache 2.0，悄无声息"
description: "三个文件改了，你用的插件不变。Karpathy LLM Wiki 为什么迁到 Apache 2.0 + DCO，以及这对用户、贡献者和下游 fork 意味着什么。"
date: 2026-07-03
tags: ["公告"]
related: ["introducing-llm-wiki", "v123-graph-engine-ai-sdk"]
series: "announcement"
---

这个版本拉进了四个 Apache 2.0 依赖，仓库有了六位真人贡献者，还有人希望自己的名字别出现在被乱改名的 fork 里——MIT 已经装不下这个项目了。

我们从 MIT 换到了 **Apache License 2.0 + DCO**。你 vault 里的插件没变。三个文件变了。

## 实际变了什么

- `LICENSE` 从 MIT 换成 Apache 2.0。
- 新增 `NOTICE` 文件，列出到目前为止为这个仓库写过代码的人。
- `CONTRIBUTING.md` 现在含一段 DCO v1.1 说明，让未来的贡献从 commit 起就有明确许可。

表面上变的就是这些。插件的 API、Obsidian 社区插件市场上架、Sponsor 区块、你的 vault 工作流——都没变。现在安装或更新，你运行时感受不到任何差异。

## 什么**没**变

- ✅ 插件依然**免费**、**开源**、在 Obsidian 社区插件市场上架。
- ✅ 你依然可以**fork**、**修改**、**围绕它提供服务**、**分发闭源衍生品**。Apache 2.0 比 MIT 只多不少——MIT 给的每项权限，Apache 都给。
- ✅ 你依然可以商用。Sponsor 区块不变。
- ✅ **在 MIT 期间做的 fork 仍保持 MIT。** 这项变更只往前算；过去贡献的代码不会被追溯改成新条款。
- ✅ 你依赖的现有 MIT fork 不受影响。它们保留 MIT 条款。

## 给贡献者——过去的和未来的

过去的贡献保留在你提交时生效的 MIT 条款下。那时只有 MIT 一个许可证在生效，法律记录明确。

往后，新贡献默认 Apache 2.0。机制是 commit 信息里的一行 `Signed-off-by:`——一句话声明你写了这些代码，或有权提交它。Linux 内核用的就是这套 DCO。全文在新的 CONTRIBUTING.md 段落里；一句话：`git commit` 加 `-s`，这行会自动加上。

如果你反对这项变更（任何理由都行），请在 [Discussion #237](https://github.com/green-dalii/obsidian-llm-wiki/discussions/237) 留评论。具体顾虑我很乐意谈。变更已经在 main 上落地了，但记录开着，你的意见重要。

## NOTICE 文件背后的人

Apache 2.0 附带的 NOTICE 是个小而具体的东西：列出为这个仓库写过代码的人。截至这个版本，是六位真人，加上一长串 issue 报告者、复现者、部分字符串的翻译者——他们不在文件里，但一样该谢。

代码贡献者（按 commit 历史顺序，不是权威顺序）：

- **Greener-Dalii**——维护者。架构、摄入流水线、检索级联、AI-SDK 迁移、多文件摄入、欢迎页、枢纽页（hub）生命周期框架、Sponsor 区块。
- **@DocTpoint**——hub-retirement 结晶信号（[PR #215](https://github.com/green-dalii/obsidian-llm-wiki/pull/215)），175 LOC + 12 单元测试 + 136 LOC 集成测试。也推动了枢纽页生命周期框架，塑造了 v1.23 的冷启动分类。
- **@Indexed-Apogrypha**——source-slug fingerprint 修复，以及几次高质量的 Issue 复现，专门针对服务商版本回归这类问题。
- **@dmarchevsky**——多个 PR 的 review 反馈。
- **@FrancoTampieri**——意大利语本地化，v1.22 的第 10 种语言。README 里现在记着的「贡献者驱动」先例，是他开的。
- **@YounianC**——v1.23 合并的 UX 改进。

更大的社区——issue 报告者、测试者、部分字符串的翻译者、请人喝咖啡的那些人——任何文件都装不下，但项目正是因为他们才存在。

---

## 附录

为什么现在改：这个项目在 MIT 下起步，之后有三件事变了。

依赖树。v1.23 拉入了 [Vercel AI-SDK v6](https://sdk.vercel.ai/) 及其四个子包（`@ai-sdk/openai@3`、`@ai-sdk/anthropic@3`、`@ai-sdk/openai-compatible@2`，外加 `ai@6`）。这些包本身都以 Apache 2.0 发布。MIT 插件搭配 Apache 2.0 依赖，法律上跑得起来，但这是个不太显眼的错配——Apache 软件基金会和多数企业法务审许可证的时候都会指出来。

贡献者群体。一个人起步的时候，MIT 是对的——范围简单，「自由分享」就是全部的理由。几个版本之后，仓库有了六位真正留下痕迹的贡献者。Apache 2.0 给每位贡献者一份明确的专利授权——一句白纸黑字的小保护：「你自己的专利，以后不会被拿去反咬这个项目。」

品牌。「Karpathy Wiki」和「Greener-Dalii」这两个名字，我们不想让乱改名的 fork 借去用。Apache 2.0 里有一条商标条款，把这件事做得很干净，同时不限制实际的 fork、修改或商用。

这件事是什么，不是什么。法律框架追上了项目的实际样子：多人贡献、依赖不少、有品牌，还要装进别人的 vault 里。这**不是**控制欲，不是对过去工作的重新许可，也不是别用插件的理由。如果你在 MIT 下用这个插件，这个变更对你不可见。如果你在 fork 或以 MIT 分发，你的 fork 保持 MIT。唯一变的，是往后新写的代码按什么条款许可。

### 你能做的事

- **如果你是用户**，你什么都不用做。插件和之前完全一样。
- **如果你贡献过代码**，你的贡献保留 MIT。你后续的 commit 应加 `Signed-off-by:` 行——`git commit -s` 自动加。
- **如果你维护 MIT fork**，你的 fork 保留 MIT。这项变更不强制你这边做任何重新许可。
- **如果你有问题或顾虑**，开放讨论在 [Discussion #237](https://github.com/green-dalii/obsidian-llm-wiki/discussions/237)。

---

源：[LICENSE](https://github.com/green-dalii/obsidian-llm-wiki/blob/main/LICENSE) · [NOTICE](https://github.com/green-dalii/obsidian-llm-wiki/blob/main/NOTICE) · [CONTRIBUTING.md](https://github.com/green-dalii/obsidian-llm-wiki/blob/main/CONTRIBUTING.md) · [Discussion #237](https://github.com/green-dalii/obsidian-llm-wiki/discussions/237)

安装：[Obsidian 社区插件](https://obsidian.md/plugins?id=karpathywiki) · [v1.23.1 发布说明](https://github.com/green-dalii/obsidian-llm-wiki/releases/tag/1.23.1)