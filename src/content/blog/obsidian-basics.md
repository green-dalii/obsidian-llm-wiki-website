---
title: "Getting Started (1): What Obsidian Keeps on Disk"
description: "A vault is a folder, a note is a text file, a link runs both ways. What you need before installing Karpathy LLM Wiki, and what Obsidian leaves out."
date: 2026-04-25
tags: ["getting-started"]
series: "getting-started"
related: ["why-llm-wiki-for-obsidian-users", "introducing-llm-wiki"]
---

## Six places and no index

The grocery list is in Apple Notes. Tuesday's meeting notes are in Google Docs. A text file on the desktop holds the quotes you liked this year, and another holds project ideas, or was that the one in Notion? Finding the quote takes five minutes of searching, and connecting it to the meeting where you said the same thing is not possible, because neither file knows the other exists.

That is the default state of personal knowledge in 2026: scattered across four apps and slowly decaying. You keep taking notes because forgetting feels worse than collecting. Collecting without structure is hoarding with extra steps.

Obsidian replaces the stack rather than adding to it. One folder, one app, and no more opening four of them to find one sentence.

## A vault is a folder on disk

A vault is a folder on your computer, and every `.md` file inside it is a note. You can keep several: one for work, one for a side project, one for the paper you are reading. They do not see each other and they do not mix.

To make one, pick an empty folder, or a folder already full of Markdown. Obsidian scans it once and indexes every file.

## A note is text with conventions

Obsidian is a Markdown editor, and the label undersells it. Markdown is formatting written into the text. `**bold**`, `*italic*`, `#` for a heading, `-` for a list item, `[text](url)` for a link. No toolbar, no format layer underneath.

The files stay readable. If Obsidian disappears tomorrow, every note is still a `.md` file that any editor on any system can open, and a terminal will render it correctly twenty years from now.

## A link is recorded at both ends

Notes link to each other with `[[wiki-links]]`. Type `[[Tesla]]` in a note and you have made a connection. Note A points at Tesla, and the Tesla page carries a backlink section listing every note that points at it. Obsidian writes the reverse side for you.

Folders and tags cannot do this. A folder puts a note in one place and a tag puts it in one bin. A link lets a note sit in as many contexts as it actually belongs to. Any note can connect to any other note, and the structure grows while you write instead of being planned first.

## What the backlinks remember for you

Open a note about machine learning and scroll to the backlinks. Three notes from months ago reference it, and you had forgotten two. That is not a memory failure. It is the normal state, and the backlinks are doing the remembering.

Structure emerges the same way. You link as you write, clusters form around topics, and Graph View draws them without you filing anything.

Orphans are the other half of it. A note with no links is an island, and Obsidian's built-in tools list every one, so nothing drifts out of sight. If a note matters, link it. If it does not, delete it.

## Install it in about a minute

1. Download. Go to [obsidian.md](https://obsidian.md) and click the button for macOS, Windows or Linux.
2. Install. Open the downloaded file and follow the prompts. About 30 seconds.
3. Open Obsidian. The welcome screen appears. Click "Create a new vault".
4. Name it. Pick a name and a location. Choose an empty folder to start clean.
5. Write one note. `Cmd+N` creates it. `# Title` for a heading, `**bold**` for emphasis, `[[Another Note]]` to link a note that does not exist yet. Click the link and Obsidian creates it.

That is the whole setup. Zero configuration.

## Only one of these keeps plain files

| Feature | Obsidian | Apple Notes | Notion | Evernote | Google Docs |
|---|---|---|---|---|---|
| File format | Plain `.md` | Proprietary | Proprietary | Proprietary | Proprietary |
| Local-first | Yes | Partial (iCloud) | No (cloud) | Partial | No (cloud) |
| Bidirectional links | Native | No | Requires setup | No | No |
| Graph View | Built-in | No | No | No | No |
| Plugins | 2000+ community | No | Limited | Limited | No |
| Offline | Full | Partial | Limited | Partial | No |
| Cost | Free (no accounts) | Free | Subscription | Subscription | Free |
| Export anywhere | Yes (plain text) | No | Limited | Limited | Limited |

Apple Notes is convenient for quick capture, and Notion is good for team databases. Evernote was good in 2015. Google Docs is for real-time collaboration. None of them was built for personal knowledge management; Obsidian was.

## The trade Obsidian makes

No cloud service. No built-in sync, though there is a paid option, or iCloud, Dropbox and Git. No real-time collaboration. No database with filters and formulas, which is Notion's territory. No AI of its own.

The trade is deliberate. Local-first ownership costs convenience, and a small core means fewer features out of the box.

## The graph is the wide shot

Graph View (`Cmd+G`) draws every note as a node and every `[[link]]` as an edge. Related notes cluster together.

Orphans sit alone as dots.

It is the only view that shows the whole vault's shape at once. Dense clusters are the topics you actually worked on; thin nodes are the things you mentioned once and left. Together they show whether you have a web or a pile of disconnected files.

## Two thousand plugins, one of them writes

Community plugins turn Obsidian into a platform: Kanban boards, calendars, daily notes with prompts, spaced repetition. There are more than 2,000, and they install in two clicks from inside the app.

Karpathy LLM Wiki is one of them. It reads your notes and writes a wiki on top of them, which is why [Getting Started (2): At Five Hundred Notes, the Links Stop](/blog/posts/why-llm-wiki-for-obsidian-users) exists. Source is on [GitHub](https://github.com/green-dalii/obsidian-llm-wiki).
