---
title: "维护（1）：wiki 不必跟着界面语言走"
description: "一个设置决定 wiki 用什么语言写，与 Obsidian 界面语言无关。提示词为什么坚持英文，以及这换来了什么。"
date: 2026-05-09
tags: ["入门必读"]
related: ["eight-languages", "introducing-llm-wiki"]
series: "maintenance"
---

一个日本开发者，Obsidian 界面是英文，笔记是日文。wiki 出来是英文，因为输出语言跟着界面语言，而界面是英文。

v1.6.5 之前没有第二个选项。唯一的办法是把 Obsidian 本身改成日文。

## 一个设置，十四种语言

v1.6.5 加了「Wiki 输出语言」，模型用哪种语言写页面由它决定，和插件界面语言彻底分开。

英文界面配日文 wiki，中文界面配英文 wiki，十四种语言任意组合：English、简体中文、繁體中文、日本語、한국어、Deutsch、Français、Español、Português、Italiano、Русский、Nederlands、Polski、ไทย，也可以自己填。

设置就是一个下拉框。别的东西它一概不碰。

## 提示词只有英文一份

插件发出去的提示词都用英文写，输出语言作为一个配置参数传进去。

英文提示词最稳；要维护的提示词只有一份，不是十四份；翻译放在生成的时候做，那本来就是模型擅长的事。

## 界面是后来才跟上的

输出语言先独立，界面语言后独立。v1.8.0 把界面做到八种，现在是十四种。

代码在 [GitHub](https://github.com/green-dalii/obsidian-llm-wiki)。
