---
title: "Maintenance (3): The Vault Checks Itself Every Four Hours"
description: "What runs while you are not looking: a watcher on every save, a full lint every four hours, a triage at startup. What each costs, and when to turn it down."
date: 2026-05-11
tags: ["guides"]
series: "maintenance"
related: ["smart-fix-all", "contradiction-detection", "v123-graph-engine-ai-sdk"]
---

The morning I opened Obsidian to 47 lint warnings, nothing had broken overnight.

They had been arriving for two weeks. A duplicate page from two overlapping sources. A dead link to a note I had renamed. An orphan that nothing pointed at. An empty stub where an extraction stopped halfway.

None of that is a failure of discipline. Two weeks is all it takes. It is what a living vault does between the afternoons you spend on it: sources change, names shift, new material arrives in batches.

Doing this by hand on a 500-page wiki is about a ten-minute chore, which is why you skip it until the warnings become unignorable.

Auto-maintenance (v1.4.0) is the part that watches for all of it continuously. Three layers on three time scales: one reacts to a save, one sweeps on a schedule, one runs at startup. They are not redundant. They differ in how much they know and how often they look.

## The watcher fires three seconds after a save

The File Watcher listens to `sources/` and `wiki/`. A modified source gets re-ingested, a change under `wiki/` triggers a rescan for broken links and orphans, and a new file gets ingestion or link validation depending on which folder it landed in.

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

`delay_ms: 3000` waits three seconds after the last change, so a batch edit produces one operation instead of a dozen. `debounce` folds a flurry of changes into a single trigger.

Leave it on. It listens to OS file system events (fsevents on macOS, inotify on Linux, ReadDirectoryChanges on Windows) rather than polling, so the idle cost is close to nothing. The exception is a very large vault on battery, where the re-ingestion spike is worth avoiding.

## The sweep that runs every four hours

Periodic Lint is the thorough one: duplicates, dead links, orphans, empty pages, missing aliases, polluted page names, in one pass. Unlike the watcher, it is not reacting to anything. It is looking.

It runs on a schedule, default every 4 hours, configurable from 30 minutes to 24 hours, or manual only.

| Check | What it finds | Avg. scan time (1K pages) |
|-------|---------------|--------------------------|
| Duplicates | Pages with >80% content similarity | 2-4s |
| Dead links | `[[wiki-links]]` pointing to nonexistent pages | <1s |
| Orphans | Pages with zero incoming links | <1s |
| Empty pages | Pages with no extracted content | <1s |
| Missing aliases | Entities without required alias fields | <1s |
| Polluted pages | Folder-prefix contamination in page names | <1s |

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

Five of those checks finish in under a second. Duplicates is the one that makes a scan take two to four.

Two settings matter. If you ingest several times a day, or share the vault with someone, `interval_hours: 1` or `2` costs nothing you would notice. If you have not added a source in weeks, once a day is plenty.

## The triage that runs at startup

Startup Health Check is not a scan, and it is not a cleanup. It answers one question: is anything broken right now. It looks at four things. Dead links from the top-level `wiki/index.md`. Entity pages that recently modified pages reference and that do not exist. Schema validation errors. An ingestion a previous session left unfinished, recorded in `wiki/log.md`.

If something is wrong you get a toast with a summary and a Run Full Lint button.

```yaml
auto_maintenance:
  startup_health_check:
    enabled: true
    show_toast: true
    include_schema_validation: true
    max_reported_issues: 5
```

Under 500ms on the largest vaults, because it samples the critical paths instead of every page.

Leave it on.

The cost is imperceptible, and a broken schema caught at startup saves you a day of wondering why the wiki feels off.

## How a duplicate gets caught

1. You edit a source note. The watcher sees it, waits three seconds, re-ingests.
2. Ingestion finishes. The new extraction overlaps an existing entity page, and a duplicate exists. The watcher does not care. Duplicates are not its job.
3. Four hours later, Periodic Lint finds the duplicate and puts it in the report. A badge appears.
4. You close Obsidian for the night. In the morning the startup check sees the unresolved duplicate and shows "1 duplicate page found. Run Full Lint to review."
5. You open Smart Fix All (v1.7.11) and click once. The duplicate merges, the links broken by the merge are repaired, and the orphan check runs.

The watcher is fast and shallow. Periodic Lint is thorough but scheduled. The startup check is neither, and that is the point: it reminds you.

Nothing in that sequence required you to remember anything.

## What it costs your machine

Idle, the watcher sits at 0.1% CPU. A change that triggers re-ingestion spikes it to 1-2% for two to five seconds. A full Periodic Lint over 1,000 pages takes three to eight seconds at around 5% CPU, on a background thread, so Obsidian stays responsive. The startup check finishes in 100 to 500ms under 1% CPU, usually before Obsidian has finished starting itself.

A full day of use adds up to less than thirty seconds of cumulative CPU time. The defaults are tuned for the 95% case, and the numbers are small enough that the honest recommendation is to leave every layer running.

## Finding is not fixing

| System | Role | When |
|--------|------|------|
| File Watcher | Detect changes immediately | Seconds after file change |
| Periodic Lint | Comprehensive detection | Every 4 hours |
| Startup Health Check | Quick triage on open | Obsidian startup |
| Smart Fix All | Fix everything at once | On demand |

Auto-maintenance detects and reports. Smart Fix All repairs. The first is the dashboard, the second is the button. One looks, the other writes, and neither guesses at the other's job. If you run both (v1.4.0+ and v1.7.11+), the loop is: an issue is detected, you get a count and a severity, and then you either run Smart Fix All or open the Lint report and work through it entry by entry.

## Settings by vault size

### Under 100 pages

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

### 100 to 1,000 pages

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

### Over 1,000 pages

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

A large vault needs the watcher delay raised so a batch operation does not re-ingest mid-batch. Trim Periodic Lint to the four checks that matter, and leave `run_on_startup` off so the first scan is not competing with Obsidian's own startup load.

When issues do pile up anyway, [Smart Fix All](/blog/posts/smart-fix-all) resolves them in one click, in causal order, with a report of what it touched. Source on [GitHub](https://github.com/green-dalii/obsidian-llm-wiki).
