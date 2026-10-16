---
name: to-cheatsheet
description: Convert a markdown notes file (headers, screenshots of formulas/diagrams, tables, code, prose) into a dense 4-column landscape LaTeX cheatsheet, compiled to a verified PDF. Use when the user has .md lecture/study notes and wants a LaTeX cheat sheet, exam reference sheet, or condensed study sheet generated from them, or mentions turning notes into a "cheatsheet".
---

# To Cheatsheet

Turn one markdown notes file into one dense, exam-ready, print-ready LaTeX cheatsheet PDF. Every piece of content in the source file must end up in the output somewhere — this is a lossless-but-condensed transform, not a summary. Maximize information density: minimal margins, small tight-leaded text, and layout choices that use horizontal space instead of leaving it blank.

**Do not force content onto fewer pages than it naturally needs.** Use the template's spacing values as given — they're already tuned dense and validated against a reference style. If content spills onto an extra page, that's fine; let `multicol` break naturally. Do not shrink list margins, paragraph spacing, or display-math spacing further just to chase a page count — that degrades legibility for no real space savings (multicol rebalances unpredictably, so last-mile squeezing rarely even closes the gap) and contradicts the density-with-legibility balance the template already strikes.

## Quick start

Given `path/to/lecture3.md`:
1. Read it fully (including every referenced image). Check for a sibling `Lectures/` folder or similar source material (slide PDFs) to ground elaboration in step 4.
2. Build `cheatsheets/lecture3.tex` from [${CLAUDE_PLUGIN_ROOT}/references/latex-template.tex](../../references/latex-template.tex).
3. Compile with `${CLAUDE_PLUGIN_ROOT}/references/compile.sh cheatsheets/lecture3.tex`.
4. Report back: PDF location, page count, and any formulas that need the user's review.

## Workflow

Create a todo per step below when running this skill.

1. **Inventory the source.** Read the full `.md` file. List every header, bullet, table, code block, link, and image reference — this list is your coverage checklist for step 9. Also check whether the notes reference source lecture material (slide decks, PDFs — commonly in a sibling `Lectures/` folder); if found, don't just use it to ground step 4's elaboration — treat it as the completeness/accuracy check per [${CLAUDE_PLUGIN_ROOT}/references/merge-into-cheatsheet.md](../../references/merge-into-cheatsheet.md) §5, since the md notes alone may not yet cover everything the source material does.

   Also check `cheatsheets/` for a course-wide `.tex` that already covers this md (same course, other lectures already present as `\cheatsection`s). If one exists, you're in **merge mode** for step 8: follow [${CLAUDE_PLUGIN_ROOT}/references/merge-into-cheatsheet.md](../../references/merge-into-cheatsheet.md) instead of assembling fresh from the template. Steps 2–7, 9–11 below still apply the same way — merge mode only changes how step 8 assembles/places the result.

2. **Classify every image.** For each screenshot/image path, use the Read tool (multimodal) to view it, then classify:
   - **Formula/equation** → transcribe to LaTeX math (`$...$` inline or `\[...\]` display).
   - **Diagram, chart, table-as-image, architecture picture** → keep as an image, embedded via `\includegraphics[width=\linewidth]{...}` at a size that fits one column.
   - If a referenced image file can't be found on disk, don't guess blindly: search plausible source locations (e.g. a note-taking app's vault/attachments folder) before concluding it's missing. If still missing, use `\fcolorbox{red}{yellow!15}{...}` as an explicit "MISSING IMAGE: <filename>" placeholder and tell the user in the final report — don't fabricate a diagram, though a well-grounded formula reconstructed from surrounding context (with `\needsreview`, see step 3) is fine.

3. **Flag low-confidence formula transcriptions.** If you're not highly confident a transcribed formula is correct, wrap it in `\needsreview{...}` (defined in the template — renders as a red-boxed highlight) AND list it explicitly in your final report to the user with the source image path, so they can supply the correct LaTeX themselves. Do not silently guess on math you're unsure of.

4. **Elaborate terse bullets — liberally, grounded in source material when available.** For point-form notes that are shorthand (fragments, bare acronyms, "see above"-style notes), add a brief clarifying phrase using `\note{...}` (defined in the template — renders in italic/gray, immediately after the point, no label). If a sibling `Lectures/` folder (or other source slides/PDFs) exists, check the relevant lecture before elaborating — ground the explanation in what the source material actually says rather than guessing from the bullet text alone. Default to adding elaboration when in doubt; the user will prune anything unnecessary afterward. No page-length constraint — do not skip elaboration to save space.

5. **Convert other markdown constructs:**
   - Tables → LaTeX `tabular`, sized to the full multicol column width: an auto-width `l` label column plus a fixed `p{5.8cm}` content column (the template's example section documents how this number was derived and how to recompute it if margins/font/column-count ever change). Never use `\toprule`/`\bottomrule` — only `\midrule`, and only between a header row and the data, if the table actually has a header row.
   - **Never wrap a table in `\resizebox{\linewidth}{!}{...}` to make it span the column.** `\resizebox` scales the whole table including its glyphs — if the table's natural content is narrower than the column (common for short comparison tables, e.g. a handful of algorithms as columns), it silently inflates the font size past the document's body size, standing out as visibly "too big" against everything else on the page. For a multi-column table that needs to fill the width, use `tabular*{\linewidth}{@{\extracolsep{\fill}}...}` instead — it stretches the *spacing* between columns, not the font.
   - Code blocks → `lstlisting` (small monospace font, no external tool dependency; the template already trims listings' default top/bottom padding).
   - Links → keep the link text only, drop the URL (URLs are dead weight on a printed sheet).

6. **Apply typographic emphasis tastefully, even beyond what the source marks up.** Bold and italics are scanning aids for exam-pressure recall, not decoration — the source `.md`'s own `**bold**`/`*italic*` is a floor, not the ceiling; add more where it genuinely helps:
   - **Bold** a term the first time it's defined or named (a protocol state, instruction type, named law/formula, key variable) and any number/value that's the critical threshold or answer — not every number.
   - *Italic* for a secondary or contrasting term, jargon on first use, or to set off an aside — this is separate from `\note{}`'s italic-gray elaboration, which is reserved specifically for added explanatory text.
   - Restraint matters more than coverage: one or two emphasis anchors per paragraph or bullet, not every noun. If most of a block is bold, none of it reads as bold.
   - Never remove emphasis already present in the source — only add to it.

7. **Maximize whitespace usage.** Don't default every list to one-item-per-line `itemize` — that wastes horizontal space when items are short. For each group of content, pick the densest layout that keeps organizational sense:
   - **Short, flat, parallel items** (a handful of short phrases with no sub-bullets) → inline prose, comma/semicolon-separated, not stacked bullets.
   - **Short parallel key-value or attribute data** (e.g. properties compared across 3+ things, or genuinely 3+ columns) → a real `tabular`, not nested bullets.
   - **A 2-column label+value table where every row is one short clause** (the grid ends up mostly empty — see the template's example section) → skip the tabular machinery and write it as prose instead: bold each row label inline, one clause per label, e.g. `\textbf{Time:} $O(b^d)$; \textbf{Space:} $O(b^d)$.` This reads faster than a skinny table and avoids wasted row padding. Reserve real `tabular` for cases with enough columns or rows that alignment actually earns its keep.
   - **Many short, one-off 4th/5th-level definitional labels** (each needs its own bolded label but not a full heading line) → `\rihead{Label}` inline run-in heading (defined in the template) instead of `\subsubsection`, saving a full line + spacing per label.
   - **Items with their own sub-bullets, or that need to stand out individually** → keep as `itemize`/`enumerate`, but with the template's tight spacing (near-zero left margin and inter-item gap already set globally — don't override it wider).
   - When still unsure, prefer whatever a human skimming for an exam answer would find fastest to scan.

8. **Assemble the `.tex`.**
   - **Fresh (no existing cheatsheet for this course):** copy [${CLAUDE_PLUGIN_ROOT}/references/latex-template.tex](../../references/latex-template.tex) as your starting point — it has the preamble, colors, and macros already set up. Map top-level (`#`/`##`) headers to `\cheatsection{...}` (full-width black banner, auto-numbered — do not use `\section`/`\section*` directly, see the template's comments for why). Lower headers map to real `\subsection{...}`/`\subsubsection{...}` (each level its own color -- `\subsection` blue, `\subsubsection` orange, `\rihead` run-in labels teal -- none reused elsewhere in the sheet; auto-numbered off `\cheatsection`'s counter — don't use the starred `*` forms). Let content free-flow through the 4 `multicol` columns — do not force sections to stay together in one column.
   - **Merge (course cheatsheet already exists, per step 1):** follow [${CLAUDE_PLUGIN_ROOT}/references/merge-into-cheatsheet.md](../../references/merge-into-cheatsheet.md) — match headings, leave already-covered sections untouched, append only genuinely new content, using the same macros and this file's own established local conventions.

9. **Coverage check.** Before compiling, diff your step-1 inventory against the assembled `.tex`: every header, bullet, table, code block, and image must appear somewhere (as text, transcribed math, `\includegraphics`, or an explicit `\needsreview`/missing-image flag). Nothing gets silently dropped.

10. **Compile and verify.** Run `${CLAUDE_PLUGIN_ROOT}/references/compile.sh <path-to-tex>`. It compiles with `pdflatex`, reports pass/fail, page count, and overfull-hbox warnings. Fix any compile errors and re-run until it succeeds — never hand back a `.tex` that doesn't compile. If you have image-rendering tools available (e.g. `gs`/ghostscript), rasterize every page and visually check the layout — a clean compile with zero overfull-hbox warnings does NOT guarantee no visual defects. Specifically zoom into (crop + upscale, don't just eyeball the full page) every column boundary near a numbered/lettered list: `enumerate`/`itemize` labels that don't fit the list's `leftmargin` protrude left with no warning and no error, silently overlapping the previous column's text at these narrow widths. If you see this, widen `leftmargin`/`labelsep` in the preamble, don't just patch the one instance.

11. **Report back.** Tell the user: where the PDF/`.tex` landed, page count, and a clear list of any `\needsreview`- or missing-image-flagged items (with source paths) that need their own input.

## Output location

Write to `cheatsheets/<basename>.tex` and `cheatsheets/<basename>.pdf`, created relative to the current working directory (creating the `cheatsheets/` folder if it doesn't exist). Images referenced by the source get copied into `cheatsheets/assets/` with descriptive filenames (not the raw screenshot timestamp names) so the `.tex` stays portable. One `.md` file in, one cheatsheet out — don't merge multiple source files unless the user explicitly asks.

## Reference

- [${CLAUDE_PLUGIN_ROOT}/references/latex-template.tex](../../references/latex-template.tex) — full preamble: `extarticle` 8pt landscape base with body text overridden to 5pt/6pt leading (extsizes has no native size below 8pt), 0.05in margins, 4-column `multicol`, near-zero list indentation, full-width black-banner `\cheatsection{}` macro (auto-numbered) and colored auto-numbered `\subsection`/`\subsubsection` all sized off explicit `\fontsize` values scaled to the body size (not extsizes' `\small`/`\footnotesize`/`\large`, which are fixed absolute sizes that don't track `\normalsize` overrides — see the template's comment if the body size is ever tuned again), `\note{}`, `\rihead{}`, and `\needsreview{}`/`\needsreviewtext{}` macros, compact table/code setup (tables at the validated full-column `p{5.8cm}` content width with no `\toprule`/`\bottomrule`, a `tabular*`+`\extracolsep{\fill}` example for wide comparison tables — never `\resizebox` a table, see step 5 — and `lstlisting` with trimmed top/bottom padding), with an annotated example section demonstrating the inline-vs-table-vs-prose-vs-itemize whitespace choices from step 7.
- [${CLAUDE_PLUGIN_ROOT}/references/compile.sh](../../references/compile.sh) — compiles a cheatsheet `.tex` with `pdflatex`, reports errors, page count, and overfull-hbox warnings.
- [${CLAUDE_PLUGIN_ROOT}/references/note-style.md](../../references/note-style.md) — your recurring terminology/phrasing conventions, mined from your own md notes across courses. Consult when writing up prose for a topic so wording matches how you'd actually describe it, not generic phrasing.
- [${CLAUDE_PLUGIN_ROOT}/references/merge-into-cheatsheet.md](../../references/merge-into-cheatsheet.md) — the incremental merge algorithm used in step 8's merge case, shared with `slides-to-cheatsheet`.
