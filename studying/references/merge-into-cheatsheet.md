# Merging Into an Existing Cheatsheet

Shared algorithm for adding content to a `cheatsheets/<course>.tex` that already exists, used by both `to-cheatsheet` (re-run on a course md whose cheatsheet already exists) and `slides-to-cheatsheet` (appending a new lecture straight from a PDF). The convention in this project is **one cheatsheet per course**, cumulative across lectures — each lecture is a top-level `\cheatsection`, so "does this lecture already have a cheatsheet" really means "does the course-wide `.tex` already have a `\cheatsection` for it."

**The governing principle: never silently rewrite or delete something already in the `.tex`.** Only add what's missing. If you find yourself wanting to "clean up" or reword an existing matched section, don't — that's out of scope for a merge (raise it to the user separately if it's genuinely wrong).

## 1. Locate the target file
Look in `cheatsheets/` for a `.tex` whose `\cheatsection` set overlaps the course (e.g. same course code in the filename or in existing `\cheatsection{...}` titles). **Require `\cheatsection` titles to include the lecture identifier** (e.g. `\cheatsection{L03: Informed Search}`, matching the source's own `L0x:`-prefixed headers) — this is what makes step 4's lecture-scoping possible, so when creating a new `\cheatsection` always carry the lecture number/label into its title, don't title it by topic alone.

If no target file exists at all, there's nothing to merge — this is a from-scratch build (for `slides-to-cheatsheet`: create the course's first cheatsheet with one `\cheatsection`; for `to-cheatsheet`: run its normal fresh workflow). If more than one plausible candidate file exists, ask the user which one.

## 2. Build the existing-content inventory
Read the target `.tex` and extract, in document order: every `\cheatsection{...}` (lecture) **with its lecture identifier**, and within each, every `\subsection{...}`/`\subsubsection{...}` title plus the text/tables/lstlistings/images between it and the next heading of equal-or-higher level. This is your "already covered" map.

## 3. Build the source-content inventory
From whichever source(s) apply (md notes' headers, and/or the PDF's slide section titles — see §5 for which source drives phrasing), list every heading and its content at the same granularity (subsection/subsubsection-equivalent), tagged with which lecture it belongs to.

## 4. Match source headings to existing headings
**First, scope by lecture, not globally.** Match the source content's lecture identifier against `\cheatsection` titles first. Only search for a heading match *within* the corresponding `\cheatsection` — never match a heading against a different lecture's `\subsection` just because the wording happens to be closer (e.g. two different lectures both covering "Caching" at different depth: each stays scoped to its own `\cheatsection`). If a source lecture has no matching `\cheatsection` at all yet, every one of its headings is a "no match" case (§4c) under a newly-created `\cheatsection`.

Within the matched lecture's scope, titles still won't always match verbatim — an md header, a PDF slide title, and a `\subsection` title for "the same" topic are often worded slightly differently (e.g. "A* Search" vs "The A* Search Algorithm"). Match by concept/topic, using judgment, not exact string equality. For each source heading:

- **(a) Matched, and existing content already covers everything the source has** → leave it completely untouched. Do not re-derive it "for consistency," do not touch its wording.
- **(b) Matched, but the source has content not reflected in the existing block** (e.g. the md gained new bullets since the `.tex` was generated, or the PDF has slides beyond what's already transcribed — exactly what happened going from a 48-page to a 70-page deck mid-session) → append only the new material to the end of that existing `\subsection`/`\subsubsection`, in the phrasing conventions already established *elsewhere in that same file* (its label vocabulary, its table/rihead/note usage) plus [note-style.md](note-style.md) for terminology choices. See §5 for how to keep this append's provenance visible in the report without cluttering the `.tex` itself.
- **(c) No match at all within the lecture's scope** (a genuinely new topic) → create a new heading and insert it in the position matching where it falls in source order relative to already-matched neighboring headings (immediately after the nearest preceding matched heading, or at the end of its `\cheatsection` if it's the last topic). Use the file's established macros and local conventions, same as the append case.

**If a chunk of source content (e.g. a deck's opening "review of last lecture" slides) genuinely straddles more than one existing `\cheatsection`:** don't split it or duplicate it across both. Attribute it to whichever existing lecture it more substantively belongs to (the one that would miss more if the content were dropped), append/match there, and note the ambiguity explicitly in the step-7 report rather than silently picking one.

## 5. Which source drives phrasing vs. completeness
- **`to-cheatsheet` (md exists for this lecture):** md notes are the phrasing/voice source — write up their own wording per `to-cheatsheet`'s elaboration rules. Cross-check the PDF (if found alongside the md, e.g. a sibling `Lectures/` folder) as the completeness/accuracy source: any PDF content not reflected in the md at all is still a gap, phrase it using [note-style.md](note-style.md) grounded in the PDF.
- **`slides-to-cheatsheet` (no md for this lecture):** the PDF is the only content source, and there is no lecture-specific phrasing to draw from — phrase everything using [note-style.md](note-style.md)'s terminology/framing conventions plus whatever local conventions the target `.tex`'s other `\cheatsection`s already established.

**Provenance stays in the report, not the `.tex`.** When §4(b) appends PDF-only-sourced material into an existing md-phrased `\subsection`, don't add any inline visual marker distinguishing the two in the cheatsheet itself — that would hurt density/readability for no exam-time benefit. Instead, track per-item provenance (which specific sentence/bullet/table came from the PDF vs. the md) so step 7's report can call it out precisely — the report is where the user finds out "this came from slides you hadn't noted yet," not the PDF itself.

## 6. Recompile and verify
Same as the base workflow: `${CLAUDE_PLUGIN_ROOT}/references/compile.sh`, check overfull-hbox warnings, rasterize and zoom into list/column boundaries near anything newly inserted.

## 7. Report back
List, per lecture touched: what was left untouched (matched + already complete), what was appended to an existing heading (and why — new md content vs. new PDF content), and what was newly created. This is the merge-specific equivalent of the base workflow's coverage report.
