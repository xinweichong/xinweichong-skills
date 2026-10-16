---
name: verify-notes
description: Verify markdown study notes and LaTeX cheatsheets for factual errors, reasoning errors, and unclear explanations, cross-checking against the course's Lectures/ slides and web search. Strictly read-only, never edits files. Use when the user wants to fact-check, verify, sanity-check, or review their notes/cheatsheet for correctness, or asks things like "is this right", "check my notes", "verify against slides", "did I misunderstand this".
---

# Verify Notes

Read a user's own `.md` notes or `.tex` cheatsheet and flag factual errors, reasoning errors, and unclear/incomplete explanations — cross-checked against the course's `Lectures/` slides and, where needed, web search. **This skill only reads and reports. It must never edit, create, or overwrite any file** — findings go in the chat response only.

## Quick start

Given a target (single file or a course folder):
1. Resolve the target to a list of `.md`/`.tex` files (skip anything under `Lectures/` itself — that's the input, not something to check).
2. For each file, find the relevant `Lectures/` slide(s) per the matching step below, and check content against them.
3. For claims slides don't cover, or where you suspect a slide itself is wrong, web-search verify.
4. Report findings in chat, grouped by file, categorized as Factual / Reasoning / Clarity.

## Workflow

Create a todo per step when running this skill.

1. **Resolve scope.** If given a single file, check just that file. If given a course folder, recurse and collect every `.md` and `.tex` file in it (excluding `Lectures/`). Cheatsheets and notes are both in scope — treat `.tex` cheatsheet body text the same as `.md` prose once LaTeX markup is stripped away.

2. **Locate relevant slides per section, don't assume.** Notes are usually organized so sections correspond to lecture numbers, but the user's own mapping isn't guaranteed correct — verify it yourself. For each section/heading in the file, fuzzy-match against `Lectures/` by lecture number and topic overlap, then skim the candidate PDF to confirm it's actually the right one before using it as ground truth. If no slide plausibly matches a section, note that section as "no slide source — web-search only" rather than forcing a bad match.

3. **Check against slides first.** For every checkable claim, explanation, or derivation in a section, compare against its matched slide content. Slides are the **primary but not absolute** source of truth — professors make mistakes and simplify. A mismatch here is a high-confidence flag by default.

4. **Web-search selectively for what slides don't resolve.** Don't try to verify every sentence — target claims that are concrete and checkable and consequential enough to matter for an exam: specific numbers, dates, named theorems/laws, formulas, complexity bounds, causal or comparative claims. Skip trivial restatements and pure definitions already backed by a matching slide. Use this for:
   - Claims not covered by any matched slide.
   - Claims where you suspect the *slide itself* is wrong or oversimplified (see step 5).
   Prefer reputable sources (textbooks, official docs, standards, papers) over random blogs; when sources conflict, say so rather than picking one arbitrarily.

5. **Distinguish "notes wrong" from "slide (possibly) wrong".** If web search strongly and consistently contradicts something the slide itself says (not just the notes), flag it as a *separate, lower-default-confidence* item: a suspected lecture-slide error, not a notes error — don't silently let a wrong slide validate wrong notes, and don't silently blame the student for a professor's mistake either. Note this needs multiple corroborating sources before flagging, since a single web source can itself be wrong.

6. **For `.tex` cheatsheets, use the template macros as signals.**
   - Every `\needsreview{...}` span was already self-flagged by the cheatsheet generator as low-confidence — surface each one in the report automatically, resolving it if you can (confirm correct, or flag as an actual error) rather than just repeating "this was uncertain."
   - `\note{...}` elaboration text is generated explanation, not the user's own words, but check it with the same rigor as everything else — it can be wrong too.

7. **Categorize every finding into exactly one of:**
   - **Factual error** — a stated fact, number, date, term, or definition contradicts the matched slide or a corroborated web source.
   - **Reasoning error** — the individual facts may be correct, but the logic, derivation, or causal link connecting them doesn't hold.
   - **Unclear/incomplete explanation** — not wrong, but missing a step, ambiguous, or would confuse a reader trying to learn from it (including under-elaborated `\note{}` text or terse fragments that don't stand on their own).

8. **For each finding, include:**
   - A short quote/location of the problematic text (file + section/heading, or line number for `.md`).
   - What's wrong and why.
   - A suggested correction (the user copy-pastes it in themselves — this skill never edits the file).
   - Source: slide name/page, or web source with enough detail to re-find it (title + publisher, not just a bare URL).

9. **Report back in chat**, grouped by file, then by category within each file. If a file had no matched slides for some sections, say so explicitly rather than silently skipping. If a file is entirely clean, say so — don't pad the report with non-findings.

## Constraints

- **Never use Write, Edit, or any file-modifying tool on the user's notes, cheatsheets, or slides.** This skill is Read + web search only.
- Don't flag stylistic or formatting preferences — only factual/reasoning/clarity substance.
- Don't invent an error to have something to report; an empty category or empty file report is a valid, useful outcome.
