---
title: "Maintenance (4): The Repair Order That Stops Undoing Itself"
description: "Duplicates, dead links, orphans, empty pages and missing aliases get one pass, in an order where no fix recreates the problem the previous one solved."
date: 2026-05-12
tags: ["guides"]
related: ["auto-maintenance", "contradiction-detection", "faster-ingestion"]
series: "maintenance"
---

A wiki at a thousand pages does not have a thousand problems. It has five, repeated a few hundred times: pages that exist twice, links that point at nothing, pages nothing links to, pages with no content, aliases nobody filled in.

Before v1.7.11, fixing them meant running Lint, reading the list, and clicking each fix. One at a time. On a large wiki that is an afternoon of clicking, and the list does not get shorter as you go. Merge two pages and a third becomes an orphan. Repair a link and the page behind it is about to be deleted.

Smart Fix All runs the repairs in one pass. The pass is short. The order is the work.

## Six passes, one dependent on the next

1. Phase -1, polluted pages: folder prefixes that leaked into page names are stripped out.
2. Phase 0, aliases: missing aliases get filled in, because duplicate detection needs something to match against.
3. Phase 1, duplicates: pages get merged. Duplicates cause a large share of the dead links, which is why this runs before link repair.
4. Phase 2, dead links: the `[[wiki-links]]` that no longer resolve get repaired.
5. Phase 3, orphans: a page with no incoming links gets at least one.
6. Phase 4, empty pages: stubs get filled with generated content.

## Dead links wait for the merge

Repair a dead link before merging duplicates and you have repaired a link to a page that is about to disappear. The link resolves, the page goes, and the next Lint run reports the same finding.

The same reasoning holds further up the list. Aliases come before duplicates because duplicate detection matches on them. Folder prefixes come first because a polluted name will not match any alias at all.

## A hundred duplicates per batch

Duplicate verification runs in batches of 100, in parallel. A batch that fails does not block the others. The rest of the pass continues. HTTP 429 is detected and turned into a suggestion you can act on, rather than a wall of failed calls.

A wiki of more than a thousand pages comes back clean in one click, with a report of what changed.

The code is on [GitHub](https://github.com/green-dalii/obsidian-llm-wiki).
