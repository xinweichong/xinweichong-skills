---
name: slides-to-cheatsheet
description: Use when the user wants a LaTeX cheatsheet generated directly from a lecture slide PDF, with no markdown notes file for that lecture to work from — e.g. "make a cheatsheet from this slide deck", "turn this PDF into a cheatsheet", or a course folder's `Lectures/*.pdf` has no matching notes yet. Not for when a `.md` notes file already exists for the lecture — that's studying:to-cheatsheet.
---

# Slides to Cheatsheet

Turn one lecture slide PDF directly into cheatsheet content, appended as a new `\cheatsection` into the course's existing cumulative cheatsheet (or a fresh one, if this is the course's first lecture). This is the inverse transform of `to-cheatsheet`: slides are verbose and redundant by design (one idea per slide, animated reveals, repeated review slides) — the job here is to **compress and select** what's exam-worthy, not elaborate terse fragments the way `to-cheatsheet` does.

There is no lecture-specific markdown to draw phrasing from — this skill exists precisely because that md doesn't exist yet. Phrasing comes from [${CLAUDE_PLUGIN_ROOT}/references/note-style.md](../../references/note-style.md) (the user's terminology/framing conventions) and, if the target cheatsheet already has other lectures in it, that file's own established local conventions (label vocabulary, table/rihead/note usage) — match the voice already present, don't introduce a different one for just this lecture.

Everything about output format, LaTeX macros, image classification, emphasis rules, whitespace-density choices, coverage checking, and compile verification is identical to `to-cheatsheet` (steps 2, 3, 5, 6, 7, 9, 10 there) — read that skill's workflow for those; this document only covers what's different: reading a slide deck instead of notes, compressing instead of elaborating, and inserting as a new `\cheatsection` via the shared merge algorithm.

## Workflow

Create a todo per step below.

0. **Confirm this is actually your job.** Check whether an md notes file for this course already covers this lecture (same course folder, an `L0x:`-style header matching this lecture's number). If it does, stop — that's `to-cheatsheet`'s job (it'll pull the PDF in as the completeness check via [merge-into-cheatsheet.md](../../references/merge-into-cheatsheet.md) §5), not this skill's.

1. **Verify the actual page count before reading.** Don't trust a tool-reported page count at face value — it can be stale (this has happened: a PDF reported as 48 pages was actually 70). Confirm independently, e.g. `pdfinfo <file>.pdf | grep Pages`, before deciding how many chunks you need. Read the whole deck in ≤20-page chunks (the page-image reader's limit) — skipping the tail of a deck silently drops entire sections (e.g. a deck's closing topic and its worked examples).

2. **Inventory the deck.** For each slide/section, note its heading, key claims, worked examples, and any formula/diagram — same granularity as `to-cheatsheet` step 9's header/bullet/table/image checklist, just with "slide's core claim" standing in for "md bullet." This is your coverage checklist for step 6: every entry must appear somewhere in the final `.tex` (as prose, transcribed math, `\includegraphics`, or an explicit `\needsreview`/missing-image flag) — collapsing several incremental-build slides that restate the same claim into one checklist entry is expected (that's what step 5 compresses), silently dropping a claim entirely is not. Slide decks often open with a review of the prior lecture — flag which slides are pure review (candidates for the overlap check in step 4) vs. new material.

3. **Classify images and flag low-confidence transcriptions** — same rules as `to-cheatsheet` steps 2–3 (formula → LaTeX math, diagram → `\includegraphics`, low-confidence → `\needsreview{}`, missing source images flagged, never fabricated).

4. **Locate the target cheatsheet and check for overlap.** Find `cheatsheets/<course>.tex` (match by course code against the PDF's path/folder name; if more than one plausible file exists, ask the user). Exactly one of these applies:
   - **No course cheatsheet exists at all yet** → this is the course's first lecture. Create it fresh from [${CLAUDE_PLUGIN_ROOT}/references/latex-template.tex](../../references/latex-template.tex) with one `\cheatsection` for this lecture (title it with the lecture identifier, e.g. `\cheatsection{L05: ...}` — required so future merges can scope by lecture, see merge-into-cheatsheet.md §1). Nothing to merge; stop here and go to step 5.
   - **It exists, and already has a `\cheatsection` for this exact lecture** (this deck continues/replaces one already processed) → this is a merge within that lecture's existing scope: follow [${CLAUDE_PLUGIN_ROOT}/references/merge-into-cheatsheet.md](../../references/merge-into-cheatsheet.md) §4(a)/(b) to extend it, appending only genuinely new content.
   - **It exists, but has no `\cheatsection` for this lecture yet** → check whether any of this deck's "pure review" slides (from step 2) duplicate content already covered in an *earlier* `\cheatsection` — don't re-add those (a one-line cross-reference is enough if genuinely needed); if a chunk of review content straddles two existing lectures, follow merge-into-cheatsheet.md §4's straddling guidance. Then create a new `\cheatsection` (lecture-identifier title, as above) for the rest, positioned after the existing lectures it follows.

5. **Compress, don't elaborate.** Slides say the same thing multiple times (title, bullet, then a diagram restating it) and reveal points incrementally across several near-duplicate slides (as seen in worked examples that re-show the same diagram per iteration) — collapse these into one dense pass rather than transcribing every slide's incremental state. Keep worked examples if they demonstrate a non-obvious mechanism (e.g. a counterexample), but summarize the mechanics rather than reproducing every iteration verbatim.

   This inverts `to-cheatsheet` step 4's "elaborate liberally, add `\note{}` explanations for terse fragments" — slides are already fuller than a terse md bullet, so don't add `\note{}` padding just to explain something the slide already explains. Reserve `\note{}` for what it's for elsewhere: a genuine aside, caveat, or "why this is true" that's implicit in the slide but not stated outright (e.g. an instructor's spoken-aside-style callout box) — not a restatement of the slide's own text.

6. **Coverage check, compile, and report** — same as `to-cheatsheet` steps 9–11: diff your inventory against the assembled/merged `.tex`, compile and visually verify, then report the PDF location, page count, any `\needsreview`/missing-image flags, and (per the merge algorithm's own reporting step) what was left untouched vs. appended vs. newly created.

## Output location

Same convention as `to-cheatsheet`: `cheatsheets/<course>.tex`/`.pdf`, one cumulative file per course. Never create a separate per-lecture `.tex` — this lecture's content belongs inside the course's existing file (or starts one, if it's the first lecture).
