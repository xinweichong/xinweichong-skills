---
name: explain-slides
description: Use when the user wants a lecture slide-deck PDF explained in real depth — walked through slide by slide the way a lecturer would, with formulas broken down term-by-term, diagrams narrated, and plain-English intuition added for the hard parts. Triggers on "explain these slides", "walk me through this lecture/deck", "help me understand [a slide PDF]", "go into detail on lecture X", "I don't get this deck, can you explain it", or any request to understand a `Lectures/*.pdf` file in depth — not just summarize it. Use this even if the user doesn't say "explain," e.g. "what is this lecture actually saying" or "break down the math in these slides." Not for turning slides into a condensed cheatsheet (that's studying:slides-to-cheatsheet) — this skill does the opposite: it expands and clarifies rather than compresses.
---

# Explain Slides

Read a lecture slide-deck PDF and produce a detailed, lecturer-style explanation of the whole thing: the flow from slide to slide, every formula broken into its parts, every diagram narrated, and plain-English intuition for anything non-obvious — the kind of explanation a good TA would give walking through the deck with a student who wants to actually understand it, not just remember it.

This is the **inverse** of `slides-to-cheatsheet`: that skill compresses a deck down to exam-ready fragments; this skill expands it into full understanding. Don't reach for cheatsheet-style terseness here — a slide that says "Divide by √d_k before softmax" in four words deserves several sentences explaining *why* dividing by that specific quantity, at that specific point in the computation, solves a specific numerical problem.

## Quick start

Given a target (a `Lectures/*.pdf` path, or "this lecture", or a course + lecture number):
1. Resolve the target to one PDF file. If ambiguous (e.g. "lecture 5" and the course has `5a.` and `5b.` files), ask which, or do both if the user's phrasing implies the whole lecture ("explain lecture 5").
2. Read the entire deck in order, in ≤20-page chunks — never skip the tail.
3. Build a per-slide inventory (heading, claims, formulas, diagrams) before writing anything, so nothing gets silently dropped.
4. Draft a hierarchical table of contents from the slide headings (big topics grouping smaller ones, with slide ranges), then write the explanation as connected prose following it, slide by slide within each section.
5. Save it to `explanations/<same basename as the PDF>.md`, sibling to the course's `Lectures/` folder.
6. Reply in chat with the file location and a short (2-4 sentence) recap of what the lecture covers — don't paste the whole explanation into chat too; the file *is* the deliverable.

## Workflow

Create a todo per step below.

### 1. Verify the actual page count before reading

Don't trust a tool-reported page count at face value — it can be stale. Confirm independently (e.g. `pdfinfo <file>.pdf | grep Pages`) before deciding how many ≤20-page chunks you need. Read the whole deck — skipping the tail silently drops a lecture's closing ideas, which is exactly the material a student is least likely to have already understood on their own.

### 2. Inventory before you write

For each slide, jot down: its heading, its core claim(s), any formula, any diagram, and where it sits relative to section-divider slides (most decks in this style use a blank blue-title slide to open each new part — use those as your section boundaries). This inventory is your coverage checklist: every slide should show up in the final explanation somewhere, even if several near-duplicate "title/bullet/formula" slides on the same idea get folded into one flowing passage rather than three repetitive ones.

Flag anything you're genuinely unsure how to explain (a symbol whose meaning isn't given on the slide, an abbreviation not spelled out anywhere in the deck) rather than guessing silently — either resolve it from context elsewhere in the deck, or say so explicitly in the explanation rather than inventing an explanation that sounds confident but might be wrong.

### 3. Explain each slide like a lecturer, not a summarizer

This is the core of the skill. For every slide with real content, go beyond restating its bullets — a student who could read the bullets themselves doesn't need this skill. Instead:

**For formulas:** don't just transcribe the equation — take it apart.
- Say in one sentence what the formula computes overall.
- Walk through each symbol/term and what role it plays (what it represents, and what its dimensions are if the slide gives them).
- Explain *why* the formula is shaped this way where that isn't obvious — e.g. why a dot product measures similarity, why you divide by √d_k specifically (large dot products push softmax into a low-gradient regime), why a residual connection is a plain addition rather than something fancier. If a slide states a fact without justifying it, that's exactly where enrichment is most valuable — a lecturer explains the reasoning a slide's bullet points had to leave out for space.
- If the same formula reappears in a more general (e.g. matrix) form later in the deck, connect the two explicitly — show how the per-token version and the batched version are the same computation.

**For diagrams:** narrate them as if pointing at the screen — what each box/arrow/color represents, what flows into what, and how the diagram relates to a formula on a nearby slide (a formula and its diagram are usually the same idea in two notations; showing the reader how they map onto each other is often the single most clarifying thing you can do).

**For plain bullet-point slides:** still add value — explain *why* this point is true or matters, give a concrete example if the slide's is thin or absent, or connect it forward/backward to another slide ("this is exactly the problem that the next slide's mechanism solves"). A slide that just states a limitation or a definition is an opportunity to explain the reasoning behind it, not just repeat it.

**Enrich with intuition and analogies** for anything conceptually hard — but ground every analogy in the slide's actual content; don't reach for a generic textbook metaphor if the deck's own worked example (a specific sentence, a specific matrix) already makes a better one available. Prefer the deck's own examples over invented ones wherever both exist.

**Keep the throughline visible.** A lecture is not a stack of independent facts — each slide exists because of what came before it and sets up what comes after. As you move through the deck, keep making that connective tissue explicit: "this is motivated by the limitation just described," "this generalizes the single-head version from two slides ago," "this is the piece that was still missing." Section-divider slides are natural checkpoints to briefly restate where the lecture has been and where it's headed next.

### 4. Structure the output file

Write to `explanations/<same basename as the source PDF, with .md instead of .pdf>.md`, sibling to the course's `Lectures/` folder (create the `explanations/` folder if it doesn't exist yet).

Use this shape:

```markdown
# [Lecture title, from the deck's own title slide]

[One short paragraph: what this lecture is about and where it sits in the course —
skip if the deck gives no hint of context, don't invent one.]

## Table of contents

[A hierarchical outline built from the slide headings, with slide ranges.
Big topics (usually the deck's section-divider slides) are top-level items;
the smaller topics inside them are nested beneath. Between top-level items, add
a one-line italic "raises the question…" bridge so the ToC itself shows the flow.]

## Part I. [Section name, from the deck's own section-divider slide] (slides a–b)

### I.1 [Topic] (slides a–b)

[Prose walkthrough of every content slide in this section, in slide order, grouping
tightly-related consecutive slides into shared paragraphs rather than one paragraph
per slide when they're clearly one continuous idea (e.g. a diagram slide immediately
followed by the formula it visualizes).]

### I.2 [Next topic] (slides a–b)
#### I.2.1 [Sub-topic, only where the ToC has one] (slides a–b)
...

## Part II. [Next section] (slides a–b)
...

## Overall narrative (closing)

[A closing synthesis paragraph or two: how the whole lecture's ideas connect end to
end — the "if you remember one thing about how this lecture hangs together" summary.
This is what turns a pile of per-slide explanations back into a single coherent story.]
```

**Building the table of contents.** Derive it from the slide headings *before* writing the prose, and let it drive the section/sub-section headings you write:
- Group by idea, not by slide: runs of consecutive slides sharing a heading (e.g. several "Pretraining BERT" slides) become one entry with a range, subdivided by what each slide actually does (objective, recipe, architecture, loss).
- Use up to three levels: big topic → sub-topic → specific point. Don't go deeper, and don't pad — a lone slide is a leaf, not a group.
- Order to show causal flow (what → how → use), not just deck order where the two differ; state the flow in a one-line lead-in above the list.
- **Number every entry, and put the same number in the matching heading in the body**, so a reader landing mid-document knows where they are without scrolling back to the ToC. Use Roman numerals for the top level and dotted decimals below: `## Part I. …`, `### I.1 …`, `#### I.1.1 …`. Heading depth tracks numbering depth (`##` = Part, `###` = X.n, `####` = X.n.m). If a ToC entry has no heading of its own (e.g. a sub-point you folded into a paragraph), drop it from the ToC rather than leaving an unmatched number.
- The ToC entries must match the body headings exactly (same number, wording and slide ranges) so the reader can find each one. Plain text is fine; only add anchor links if you've verified they resolve.
- Slide ranges in headings are half of the grounding: keep `(slides a–b)` on every numbered heading.
- Include "Overall narrative" as the final entry.

Prose, not bullet-fragment cheatsheet style — full sentences that could be read aloud. (The table of contents is the one deliberate exception: it is an outline.) Inline math is fine as LaTeX (`$...$`/`$$...$$`) since this is a `.md` file the user can render.

### 5. Report back in chat

Tell the user where the file was saved, and give a short (2-4 sentence) recap of the lecture's overall content and structure — enough for them to decide whether to open it now. Don't reproduce the full explanation in chat; the file is the deliverable, and duplicating it wastes the user's time re-reading the same thing twice.

## Handling a lecture split across multiple PDFs

Some lectures are split into parts (e.g. `5a. neural_lms.pdf` and `5b. transformers.pdf`). If the user's request implies the whole lecture ("explain lecture 5", "help me understand this week's material") and multiple part-files exist, explain each into its own `explanations/<basename>.md` file (matching the one-file-per-PDF convention used for cheatsheets and everything else in this plugin) — don't merge them into one file, since they may be revisited/updated independently later.

## Out of scope

- **Diffing two versions of a revised deck** (e.g. explaining only what changed between an original and a "_revised" slide PDF) is a distinct workflow, not covered here — do that manually by reading both decks and comparing, the way it was done before this skill existed, rather than trying to force it through this skill's single-deck flow.
- **Condensing into a cheatsheet** is the opposite operation — that's `studying:slides-to-cheatsheet`.
- **Fact-checking existing notes against slides** is `studying:verify-notes`, not this skill — this skill explains a deck on its own terms, it doesn't check anything against it.

## Output location

`explanations/<same basename as the source PDF>.md`, sibling to the course's `Lectures/` folder — one file per source PDF, following the same per-course-folder convention as `cheatsheets/<course>.tex`.
