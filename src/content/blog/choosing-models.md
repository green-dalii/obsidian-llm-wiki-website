---
title: "Inside the System (2): Picking a Model for Ingestion and Query"
description: "Ingestion wants cheap tokens and a large context window. Query wants a better model. What I run for each, what it costs, and what an HTTP 429 actually means."
date: 2026-05-21
tags: ["internals"]
related: ["modular-architecture", "faster-ingestion", "first-100-pages", "v1290-minor-release"]
series: "inside-the-system"
---

The question I get second most is which model to use. The first is how to install it.

I have answered the model question in enough issues that writing it down once is cheaper than answering it again.

The short version: two models. Ingestion and query ask different things of a provider, and what is cheapest for one is a bad deal for the other.

## Ingestion is where the money goes

Ingestion is the token-heavy operation. It runs again on every note you add, so two things decide whether it stays affordable: the context window has to hold the pages you already have, and the price per token has to survive being paid a thousand times.

DeepSeek V4-Flash is $0.14 per million tokens, the lowest in the list, and it is what I point at a folder of new notes. Gemini-3.5-Flash is the other option, and its argument is speed. Four times the output rate of GPT-5.5, which you notice on a long run.

## Query spends little and needs more

A query reads a few pages and writes a paragraph. The token count per question is small, which makes quality per token worth buying.

Claude Sonnet 4.6 is the balance. Claude Opus 4.7 costs more and is better, so it goes on the questions where a wrong answer costs more than the call.

## The pairing I actually use

DeepSeek for ingestion, Claude for query. That is the recommendation. Two API keys in settings. Nothing else.

## A 429 is a concurrency problem

When a provider starts returning HTTP 429, the model is fine. You are sending more requests than your tier allows. Lower concurrency to 1-2, raise the batch delay to 500-800ms, and the run finishes.

Raising the timeout instead gets you slower 429s.

## Local models are for asking

Ollama and LM Studio answer queries well. Their context windows run from 8K to 128K, enough to read several pages and reply, not enough to process a long source note in one pass. Query locally if you want. Ingest with a hosted model.

The provider list and the settings they need are in the repo: [GitHub](https://github.com/green-dalii/obsidian-llm-wiki).
