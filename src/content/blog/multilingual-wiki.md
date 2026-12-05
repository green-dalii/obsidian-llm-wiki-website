---
title: "Maintenance (1): The Wiki Does Not Have to Match Your Interface"
description: "One setting decides what language the wiki is written in, independent of Obsidian's UI. Why every prompt stays in English, and what that buys."
date: 2026-05-09
tags: ["getting-started"]
related: ["eight-languages", "introducing-llm-wiki"]
series: "maintenance"
---

A Japanese developer, Obsidian in English, notes in Japanese. The wiki comes out in English, because the output language was the interface language, and the interface was in English.

Before v1.6.5 there was no alternative. The only lever was to switch Obsidian itself to Japanese.

## One setting, fourteen languages

v1.6.5 added Wiki Output Language. It decides what language the model writes pages in, and it is independent of the plugin's UI language.

English interface with a Japanese wiki. Chinese interface with an English wiki. Any pairing across the fourteen: English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español, Português, Italiano, Русский, Nederlands, Polski, ไทย. Custom input is accepted too.

The setting is a dropdown. Nothing else changes.

## Prompts stay in English

Every prompt the plugin sends is written in English. The output language goes in as one configuration parameter.

That keeps prompt quality consistent, since English prompts are the most reliable. It leaves one prompt to maintain instead of fourteen. And it puts the translation at generation time, which is work the model already does.

## The interface caught up later

Output language came first. The interface itself followed in v1.8.0 at eight languages, and it is fourteen now.

The code is on [GitHub](https://github.com/green-dalii/obsidian-llm-wiki).
