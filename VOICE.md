# VOICE.md — how this site is written

The site has one voice. It is the voice of someone who built the thing, has run it on
their own vault, and is telling you what they found. Not a brand. Not a brochure.
Not a launch announcement.

This document exists because the copy drifted. Twice. The landing page kept the shape of
2019-era SaaS marketing while the blog grew a better voice in its newest posts, and the
result was a site that sounded like two different authors, both slightly synthetic.

## What "AI-sounding" actually is

It is almost never vocabulary. "Delve", "seamless" and "leverage" are the easy tells, and
this site has almost none of them (3 instances across 45,000 words of blog, at last count).
What makes prose read as machine-written is six structural habits. All six are present
here, and they are measurable.

### 1. Symmetry for its own sake

Three items of equal length. Two clauses mirrored around a semicolon. A title and a
subtitle that repeat each other's shape.

    Notes, PDFs, anything you read. We turn them into a knowledge base you can query.
    Just take notes. / We organize into Wiki.
    No folders. No tags. No work.

Humans write unevenly. They put the important thing first and let the second thing be
short, because they ran out of interest in the second thing.

### 2. Negation as a personality

"No server, no tracking." "Not an island." "Not features. A new relationship."
"Not a summary, but a digest." The construction promises a reveal and delivers a
re-phrasing, and it appears in nearly every section of the old copy.

### 3. Enumerative scaffolding

"Three Types of Contradictions", "Three Burdens of Manual Wiki Maintenance",
"Phase 1 / Phase 2 / Phase 3", "## Step 1 … ## Step 5", "## Practical Tips",
"## Next Steps", "## Limitations". Nine posts end with a section titled "Next Steps"
and four with "Practical Tips", because that is the shape a model produces when asked
for an article. A person writing about their own work organises around the problem they
hit, not around a template.

### 4. Bold lead-ins

`**Burden 1: Page creation.**` at the start of every other paragraph. It is a table of
contents wearing a paragraph's clothes, and it flattens prose into a list of labels.

### 5. Abstract nouns where a physical object belongs

"relatedness", "traceability", "a new relationship with everything you read",
"knowledge architecture", "the accumulation paradox". Each one is a noun for something
that is actually a thing you can point at: a page, a link, a folder, a file that
did not get opened again.

### 6. Uniform temperature

Every card is 28 words. Every section has a label, a title, and a subtitle that restates
the title. Every paragraph is three sentences. Nothing is allowed to be three words long,
and nothing is allowed to run for six lines. The absence of variation reads as the absence
of a person.

## The voice

**Blog:** a working notebook. First person singular where it is true, past tense for things
that happened, present tense for things that are true now. It is allowed to say "this was
wrong", "I do not know why", "this is worse than it sounds". It names files, versions,
commands, and the specific note that broke.

**Landing page:** the same person, on their best behaviour, with less to say. Short
declarative sentences. A concrete noun in every headline. One claim per section. If a
sentence could appear on any other AI tool's homepage, it is not finished.

**Both:** the reader is someone with 900 notes and no system, who has been disappointed by
note-taking apps before. Assume they are sceptical and busy. Do not sell. Show.

## Rules

1. **Say the thing, then stop.** No sentence whose only job is to introduce the next one.
2. **One idea per sentence.** If a sentence has two "and"s and an em dash, it is two
   sentences that have not been separated yet.
3. **Prefer the physical.** A page, a folder, a button, a key, a note that was never
   opened again. Never "knowledge architecture".
4. **Vary the length on purpose.** A three-word sentence after two long ones is the
   strongest emphasis available. Use it once per section, not once per paragraph.
5. **Never use three items where two will do, or one.** Real lists have the length the
   material has, not the length that looks balanced.
6. **No "not X, but Y".** If the negation carries information, state the fact directly.
   "It writes to one folder" beats "It is not a black box".
7. **No rhetorical questions as headings.** They are a promise of an answer the reader
   did not ask for.
8. **Admit one limit per page.** The document converter uploads to a third party. Local
   models are slower. The graph hides index.md. Naming the cost is what makes the rest
   believable.
9. **Banned words:** seamless, robust, powerful, effortless, unlock, elevate, empower,
   delve, leverage, game-changing, cutting-edge, revolutionary, curated, bespoke.
10. **Banned shapes:** triads in headlines; "Everything you need to…"; "Whether you're
    a … or a …"; a subtitle that repeats its title with different words; a section label
    that is an abstract noun.

## The self-check

Read it aloud. If you would not say it to one person across a table, rewrite it.

Then ask: *which sentence here could only have been written by someone who has used this
plugin?* If the answer is none, the paragraph is filler. Delete it and write the one that
could.

## Before and after

Landing hero:

    Before: Just take notes. / We organize into Wiki.
    After:  You took the notes. / It finishes them.

Feature card:

    Before: Living links — Every page joins your Obsidian graph. Open Graph View — and
            watch your knowledge grow.
    After:  Links that survive edits — Generated pages sit in your graph like any other
            note. Rename a page and its backlinks follow.

Blog section header:

    Before: ## Three Burdens of Manual Wiki Maintenance
    After:  ## What actually goes wrong at 500 notes

Blog sentence:

    Before: This is the accumulation paradox: the knowledge you've collected becomes
            harder to access as it grows.
    After:  The notes do not rot. Your index of them does. At 500 notes you have stopped
            remembering what is in the vault, so you re-read, re-summarise, and re-file
            the same three ideas.
