---
title: "Inside the System (8): Why the Wiki Opens in Obsidian's Own Graph"
description: "The graph is the plugin's best argument and the one thing users could not reach. Three design constraints decided what opens: a hub that swallows the picture, a palette that runs out of colours, and an alpha value that paints nodes as unmatched."
date: 2026-12-04
tags: ["internals"]
series: "inside-the-system"
related: ["v1330-minor-release", "monte-carlo-ppr", "query-engine-pipeline", "v1290-minor-release", "canvas-llm-wiki"]
---

Every feature in this plugin eventually runs into the same question: *how do you know it worked?* The answer has always been the graph. A vault before ingest is a folder tree; a vault after it is a shape — clusters where your reading converged, bridges between topics you did not know were related, and the occasional page hanging alone because you mentioned it once.

Users could open that graph. What they could not do was open it **on the wiki**. The graph icon shows the whole vault, so the ritual was: open graph, open its settings, type a path filter by hand — and then close the settings, hoping the view kept it. Every time.

v1.33.0 ships a command that does it in one step. This piece is about the three constraints that shaped it, because none of them is obvious from the outside and all three changed the visual result.

## Constraint one: the table of contents is the biggest node

Obsidian's graph sizes a node by its link count. A wiki page that links twenty others is therefore a large node, and `index.md` links **every** page in the wiki, because that is what an index is.

Include it and the picture inverts. The index becomes an order of magnitude larger than anything else, every page gains an edge to it, and the force layout pulls the whole graph toward that one point. What you see is a star with a table of contents at the centre — and the relatedness the graph exists to show sits underneath a link that only means "this page is listed".

So the filter excludes two generated files: `index.md` and `log.md`. The second is a weaker version of the same problem — the log is appended on every ingest, and its edges say "this run touched this page", not "these pages belong together".

This is not a cosmetic decision, and it is not new thinking in this codebase. The retrieval engine has treated hub link density as a *finding* since v1.23: a link from a page that links everything is weak evidence that two ideas relate (#157, #175). Showing the index in the graph would have made the picture argue the opposite of what the engine believes.

## Constraint two: a fixed palette runs out before the tags do

The command colours nodes by tag. The obvious implementation is a ten-colour array, indexed by tag order. It fails at the eleventh tag: two tags share a colour, and that is the one outcome a legend cannot survive — you point at a node, and cannot say which group it belongs to.

The palette is generated instead. Hue advances by the **golden angle**, 137.508°, which is the arrangement that keeps consecutive values as far apart on the wheel as possible; saturation and lightness are fixed, so no tag wins attention by being brighter. Measured on the plugin's default vocabularies, that is 31 groups with a smallest hue gap of 7.7° — close, but every group is distinguishable.

Three smaller decisions sit inside that one:

- **Groups come from settings, not from pages.** Reading the pages would build a legend out of what has already been written, so a tag you configured but have not used yet would be missing — and its nodes would be the ones that look ungrouped the first time it appears.
- **`other` appears once.** It is the fallback in both the entity and the concept vocabulary. Emitting it twice would paint the same nodes with two colours, and the later one would silently win.
- **A tag has three spellings.** `["tags":method]`, `[tags:method]` and `tag:#method` select the same nodes. Adding a second group for a tag the user already coloured would paint those nodes twice, so an existing group is recognised under any of the three and kept as it is.

That last point is the whole philosophy of the command in one line: **it adds a legend, it does not overrule one.**

## Constraint three: alpha is not opacity

The graph stores each colour as an integer and an alpha multiplier. The natural instinct is to soften the colours — 0.8, 0.6 — so the nodes do not shout.

That breaks the meaning. Obsidian multiplies the alpha into the node fill, and a node with a low multiplier renders as the *washed-out* state the graph uses for nodes that matched no group at all. A soft colour is therefore not a quiet colour; it is a claim that these nodes are ungrouped, in a picture whose entire purpose is showing which group they are in.

Alpha is 1. Saturation and lightness do the softening instead, which is why every tag sits at the same 0.62 / 0.55 rather than at a hand-picked set of pretty colours.

## What the command actually writes

Obsidian's graph options are not in the public API. `app.internalPlugins` is undocumented, so every access is feature-detected and every failure is a Notice rather than an exception — a silent no-op would be worse than an error, because the user would be looking at an unfiltered graph and believe it was filtered.

The command writes exactly two fields: the search filter, and the colour groups. Groups, forces and display settings are the user's, and a filter is the one thing this command exists to set.

One more decision is worth recording because it looks unnecessary until it is not: **an already-open graph view is replaced, not reused.** A view reads its options when it is constructed. Whether a live view re-reads them after a programmatic write is undocumented — and a command whose correctness depends on undocumented behaviour is a command that works until it does not. A freshly opened view reads the options by construction.

## What this does not prove

The last step — that a graph view constructed after this write actually applies the filter — is not reachable from a unit test. Everything above the view is covered; the view itself needs a real vault. The command is therefore written to fail loudly rather than quietly: if the graph plugin is missing or disabled, you get a Notice and no window, which is a worse-looking outcome than a silent success and a far better one than a graph that lies.

## Why it belongs in this series

The other seven pieces in this series are about retrieval: how a question finds a page. This one is about the same claim from the other side. The engine says a link from a hub is weak evidence. The graph now excludes the biggest hub in the system by default, colours what remains by the vocabulary the engine itself enforces, and keeps the user's own choices on top.

Two surfaces, one belief: **structure is only worth showing when it means something.**

---

*The command is **Render the configured LLM Wiki graph** — command palette, or the book icon in the ribbon. The filter is a saved graph setting, so clearing it in the graph's own settings panel restores the whole-vault view.*
