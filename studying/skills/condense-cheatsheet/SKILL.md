---
name: condense-cheatsheet
description: Use when a to-cheatsheet-style LaTeX cheatsheet already exists and needs to fit a hard page limit (e.g. "condense this to 2 pages", "this cheatsheet is too long", "shrink my cheatsheet to fit on one side"). Not for generating a cheatsheet from markdown notes for the first time — that's studying:to-cheatsheet.
---

# Condense Cheatsheet

Shrink an existing `to-cheatsheet` LaTeX output to a required page count. This is the deliberate inverse of `to-cheatsheet`'s "no page-length constraint" stance — here a page budget is the whole point, and content loss is expected and negotiated with the user, not avoided.

**The three invariants that must never break, no matter how much pressure to hit the page count:**
1. **Font size and margins never change.** Not by 0.1pt, not "just this once," not as a last resort. They stay exactly as in the source `.tex`. (Exception: recovering a lost `.condensed.tex` from a surviving PDF only — see "Recovering a lost `.condensed.tex`" below. That is not a condensing decision, it's matching already-approved prior work, and it requires the user's explicit go-ahead each time font/margin is touched.)
2. **No content is deleted or reworded without the user approving that specific item first.** Never delete-then-report. Always propose-then-wait. (Exception: mechanical point-form/symbol compression that changes no fact — see "Telegraphic point-form compression" in step 3 — is a formatting transform, not rewording, and runs automatically without per-item approval.)
3. **Never overwrite an existing `cheatsheets/<name>.condensed.tex`.** If one already exists, it holds prior condensing decisions (manual cuts, rewrites, layout tweaks) that are NOT reconstructable from the master `.tex` — the master was never page-constrained, so it has no record of what was cut or how. Overwriting it destroys that work with no way back (there is no git repo backing these files, and no automatic backup). Treat any existing `.condensed.tex` as already-approved output: append new master content to it, never replace it. See step 2. If you've already made this mistake and the file is gone: see "Recovering a lost `.condensed.tex`" below before doing anything else — do not try to silently re-derive it from memory.

## When NOT to use

The source `.tex` doesn't exist yet (use `studying:to-cheatsheet` first), or the cheatsheet already fits the target page count with no changes needed at all (say so and stop after step 1).

## Recovering a lost `.condensed.tex`

If invariant 3 was violated (a prior `.condensed.tex` got overwritten/deleted and there's no backup, no git) but a rendered PDF from that prior version survives somewhere (Downloads, email, printed-and-rescanned, anywhere), it can be reconstructed — but this is a different mode from normal condensing, with a different tradeoff: the goal is now *matching already-approved prior work exactly*, not making fresh condensing decisions. Concretely:

1. **Read the reference PDF directly** (the `Read` tool handles PDFs) to transcribe wording/structure — don't rely on `pdftotext` alone for anything containing math, it mangles sub/superscripts and fraction layout into unreadable garbage. Use `pdftotext` only for quick word-count sanity checks.
2. **Rebuild content first, at the master's normal font/margin**, matching the reference PDF's wording and structure exactly (which subsections were cut, which `\note{}`s survived, any table restructuring). Compile and sanity-check against the reference before touching font size at all.
3. **Only if the page still doesn't visually match** (content fits in fewer/more columns than the reference despite identical wording) should font size become suspect. Don't guess-and-eyeball — eyeballing rendered PNGs at small sizes is unreliable and easy to mismeasure (columns can look like they have rules when they don't, "which column has content" is easy to miscount by one). Instead measure both PDFs precisely with `pdfplumber` (`pip install pdfplumber` if missing):
   ```python
   import pdfplumber
   with pdfplumber.open(path) as pdf:
       page = pdf.pages[0]
       # exact embedded font sizes in use, with counts:
       from collections import Counter
       print(Counter(round(c['size'], 2) for c in page.chars))
       # which quarter/column of the page has content, and how far down (0=top,1=bottom):
       bounds = [0, page.width/4, page.width/2, page.width*3/4, page.width]
       # bucket chars by x0 into these bounds, take max(c['top'])/page.height per bucket
   ```
   This gives ground truth (exact point sizes, exact fraction of each column filled) instead of a guess. Compare the reference PDF's size histogram against your rebuild's — match the dominant (body) size first, then the header sizes.
4. **Scale every font declaration by the same ratio, not just `\normalsize`.** The template hardcodes `\cheatsection`'s banner, `\subsection`, and `\subsubsection` sizes as literal `\fontsize{...}` values, independent of `\normalsize` — shrinking only `\normalsize` leaves headers at the master's original size, breaking the visual hierarchy (confirmed via `pdfplumber`: headers stayed ~identical pixel height while body visibly shrank). Compute each scaled value as `original_value * (new_body_size / old_body_size)` and keep the existing size:leading ratio for each (e.g. if body goes from `\fontsize{5}{6}` to `\fontsize{4}{4.8}`, a `\fontsize{5.5}{6.5}` header becomes `\fontsize{4.4}{5.2}`).
5. **Apply the "Custom font-size boilerplate" below whenever `\normalsize` becomes a non-standard size** (see that section for what "non-standard" means and why it matters) — don't wait for symptoms to show up, add it proactively as part of the same edit that changes `\fontsize`.
6. **This is a font/margin-floor exception** (invariant 1) — get the user's explicit go-ahead before changing `\normalsize` away from the master's value, same as any other invariant exception, even though the goal here is fidelity rather than fitting a page budget.

## Custom font-size boilerplate (apply any time `\normalsize` changes to a non-standard size)

This applies whenever this skill (or a future run of it, on any cheatsheet, in any project) sets `\normalsize` to something other than a classic Computer Modern design size — 5, 6, 7, 8, 9, 10, 10.95, 12, 14.4pt, etc. Non-standard sizes (4pt, 4.4pt, 3.6pt, 6pt from the 0.8x-scaling example above, or any other custom value) hit two independent LaTeX bugs that cost significant time to diagnose the first time around. Both fixes are cheap and harmless to apply even if you're not sure you need them yet — add them in the same edit that introduces the custom `\fontsize`, don't wait to see if symptoms appear.

**1. Add `\usepackage{lmodern}` to the preamble, near the top (before other font-related packages).**

Why: Computer Modern only ships pre-generated at the classic design sizes listed above. Requesting `\fontsize{4}{4.8}` (or any non-classic value) without `lmodern` produces `LaTeX Font Warning: Font shape ... in size <4> not available` in the compile log, and LaTeX silently substitutes the nearest available size **without actually scaling it** — the page renders at ~5pt regardless of what was requested, with no error, and looks deceptively unchanged between iterations if you're eyeballing a rendered PNG. `lmodern` swaps in genuinely scalable outline fonts that render at any requested point size correctly. It's visually near-identical to Computer Modern (slightly different glyph outlines) — mention this as a side effect when first introducing it, but it's safe to add proactively rather than wait for the warning to appear.

**Verification, every time `\normalsize` changes:** grep the compile log for `not available`, and confirm the actual rendered size independent of the source (never trust "it compiled with no errors" or "the PNG looks about the same" as proof — both are exactly how this bug hides):
```python
import pdfplumber
from collections import Counter
with pdfplumber.open(pdf_path) as pdf:
    print(Counter(round(c['size'], 2) for c in pdf.pages[0].chars))
```
The dominant size in that histogram should match what `\normalsize` requested (within ~0.05pt of rounding). If it doesn't, `lmodern` is missing or didn't load.

**2. Redefine `\sum`, `\prod`, `\lim` (and any other large operator actually used in the document, e.g. `\int`, `\bigcup`) to force a compact, inline-sized glyph.**

Why: large operators do not shrink with the rest of the text at custom font sizes — not inline, not even after `\DeclareMathSizes` — they render stuck at a large fixed glyph (observed: ~10pt regardless of a 4pt body) because their display-vs-text glyph selection isn't governed by `\normalsize`/`\DeclareMathSizes` the way regular text and scripts are. Left unfixed, every formula containing a sum/product/limit balloons that line's height and makes the surrounding tiny body text unreadable by comparison. Fix by forcing the glyph size directly via `\scalebox`, and switch to side-limits (`\nolimits`) instead of stacked limits — this also saves vertical space, which is the whole point of condensing:

```latex
\let\oldsum\sum
\renewcommand{\sum}{\mathop{\scalebox{S}{$\oldsum$}}\nolimits}
\let\oldprod\prod
\renewcommand{\prod}{\mathop{\scalebox{S}{$\oldprod$}}\nolimits}
\let\oldlim\lim
\renewcommand{\lim}{\textstyle\oldlim\nolimits}
% add \int, \bigcup, etc. the same way if the document uses them
```

**Compute `S` — don't reuse a magic number from a prior document.** The stuck glyph size is roughly constant (~10pt) regardless of body size, so `S ≈ desired_body_pt / 10`. But confirm rather than assume: compile once *without* the redefinition, run the `pdfplumber` size-histogram snippet above, and look for a size that's a clear outlier from the body/header cluster (e.g. body=3.99, headers=4.38/5.98, then a lone 9.96 — that 9.96 is the stuck operator glyph). Then `S = desired_body_pt / that_outlier_value`. For a 4pt body against an observed ~9.96pt stuck glyph, `S ≈ 0.40–0.42`.

## Measuring precisely

Never judge fit by eyeballing a rendered page or trusting "it compiled with no errors" — both hide real state (see the font-size boilerplate above for how badly "no errors" can lie). Use `pdfplumber` (`pip install pdfplumber` if missing) at every measure/remeasure point in the workflow below, not only for font-size recovery:

```python
import pdfplumber
with pdfplumber.open(pdf_path) as pdf:
    total = 0
    col_chars = []
    for i, page in enumerate(pdf.pages, 1):
        bounds = [0, page.width/4, page.width/2, page.width*3/4, page.width]
        for q in range(4):
            chars = [c for c in page.chars if bounds[q] <= c['x0'] < bounds[q+1]]
            if chars:
                col_chars.append(len(chars)); total += len(chars)
                fill = max(c['top'] for c in chars) / page.height
                print(f"page {i} col{q+1}: fill={fill:.0%}")
            else:
                print(f"page {i} col{q+1}: empty")
# capacity of one page = 4 * (avg chars in a column that's actually full)
full_cols = [c for c in col_chars if c > 4000]  # threshold: tune to this doc's column height
avg_full = sum(full_cols) / len(full_cols)
print(f"total rendered chars: {total}; 1-page capacity: {4*avg_full:.0f}; "
      f"still need to remove ~{total - 4*avg_full:.0f} rendered chars")
```

This gives three things a bare page-count number hides: (1) **per-column fill %** — column 4 at 90% (nearly there) reads very differently from 10% (large gap), even though both are "still 2 pages"; (2) **a falsifiable character-count target** — "remove ~6,000 rendered chars" can be checked against a technique's actual yield before spending a round-trip proposing it, unlike "make it shorter"; (3) **an early check on whether a whole content-cut class can even close the gap** — if every `\note{}` in scope for class 2 sums to less than the character deficit, say that before running the class, not after cutting all of it and finding it wasn't enough.

Re-run this after every edit batch — each lossless technique in step 3, each approved cut round in step 4 — it's cheap and catches regressions (an edit that grew instead of shrank) immediately rather than at the next full recompile.

## Workflow

Create a todo per step when running this skill.

1. **Get the target page count.** If not given, ask for it before touching anything.

2. **Measure the baseline.** First check whether `cheatsheets/<name>.condensed.tex` already exists.

   - **If it does NOT exist** (first condensing pass for this cheatsheet): copy the source `.tex` to `cheatsheets/<name>.condensed.tex` unchanged.
   - **If it already exists** (a prior condensing pass happened): this file holds prior approved condensing work — per invariant 3, it is never blindly copied over. Instead:
     1. Read both the existing `.condensed.tex` and the current master `.tex`.
     2. Diff them at the `\cheatsection{...}` level to find which top-level sections in the master are **not yet present** in the condensed file (e.g. new lectures/topics added to the master since the last condensing pass).
     3. If master sections were *edited* (not just added) since the last pass, do NOT silently propagate those edits into already-condensed content — flag the discrepancy to the user and ask whether to pull in the edit, before touching anything.
     4. Append only the new, not-yet-condensed sections to `cheatsheets/<name>.condensed.tex` (before `\end{multicols*}`), verbatim from the master, leaving every existing line in the file untouched.
     5. Everything else in this workflow (layout squeeze, content cuts) from this point on applies only to the newly-appended sections, unless the user explicitly asks to revisit already-condensed content — that always requires the same per-item approval as any other cut (invariant 2), never a blanket re-run.

   Compile with `${CLAUDE_PLUGIN_ROOT}/references/compile.sh cheatsheets/<name>.condensed.tex` (reuse this script — it already reports page count and overfull-hbox warnings from the pdflatex log; don't rasterize with `gs` or reach for `pdfinfo` to get a page count, the log already has it). If pages ≤ target: report success and stop here. Nothing else in this workflow runs.

3. **Lossless squeeze**, only if step 2 was over budget. Nothing in this step changes a fact, a number, a relationship, or the meaning of a sentence — it only changes how that meaning is typeset. Because it's lossless it needs no per-item approval (invariant 2 doesn't apply to it) and it should be **exhausted before considering any content cut in step 4**. In validation on a real 7-lecture, 4pt cheatsheet (2 pages → 1 page target), part A below reclaimed roughly **25× more space than step 4's first content-cut class did** — duplicate-content cuts felt like the obvious first move but were nearly the smallest lever available. Work the parts in order, A then B then C, remeasuring (see "Measuring precisely" above) after each.

   **A. Notation & structure rewriting — highest yield, try first:**
   - **Run-in headings, both levels.** Not just `\subsubsection` — `\subsection` too, via:
     ```latex
     \titleformat{\subsection}[runin]
       {\normalfont\bfseries\color{sectioncolor}\fontsize{4.4}{5.2}\selectfont}
       {\thesubsection}{0.5em}{}[\;]
     \titlespacing{\subsection}{0pt}{1.5pt}{0.4em}
     ```
     (keep each level's color when converting: `sectioncolor` blue for `\subsection`, `subsubcolor` orange for `\subsubsection`, `riheadcolor` teal for `\rihead` -- never collapse them back to one color; the trailing `[\;]` puts a space between the heading and the body text that follows it; the larger `\titlespacing` bottom value keeps it separated from the next paragraph). Do the same for `\subsubsection`. Converting standalone heading lines to run-in was the single biggest lever measured in validation — reclaimed roughly half a column across 29 subsections + 41 subsubsections on its own.
     - **Gotcha:** a run-in heading immediately followed by a `tabular`/`lstlisting`/other non-paragraph block produces an overfull hbox — LaTeX tries to typeset the heading and the block's first line as one paragraph. Fix by forcing a break right after the heading: `\subsection{Label}\mbox{}\par\nobreak` before the block. `\par` alone is not enough; the run-in title still expects inline content to follow it.
   - **Flatten equations.** Inline any `\[...\]` display that fits on one line as `$...$` — display mode adds vertical padding a single-line result doesn't need. Factor a repeated sub-expression into a shorthand defined once and reused (e.g. define `$\sigma(x)=(1+e^{-x})^{-1}$` once instead of writing out `\frac{1}{1+e^{-s_1}}` seven more times). Flatten `pmatrix`/`bmatrix` blocks into inline row notation — `$(s_1\,s_2)=(i_1\,i_2\,1)[w_1\,w_3;\,w_2\,w_4;\,b_1\,b_2]$` reads as one line where a stacked 3-row matrix is three. Merge a `\begin{aligned}...\end{aligned}` block back into one inline line (commas or `$\Rightarrow$` between steps) whenever the steps don't actually need vertical column alignment to stay readable — most short derivations don't.
   - **Avoid tall delimiters at custom font sizes.** `\big(`, `\Big(`, `\dfrac`, and `\big/` don't shrink to match a non-standard `\normalsize` the way plain `(`, `\frac`, and `/` do — same family of bug as the stuck `\sum`/`\prod` glyph covered in the font-size boilerplate above — so they render visibly taller than the surrounding line and inflate its height. Prefer bare `(...)`, `\frac{}{}`, or rewriting as `a/b`; reserve `\left(\right)` for expressions genuinely tall enough to need it (a stacked fraction inside, a matrix).
   - **Inline short lists.** A flat `itemize`/`enumerate` with short, parallel items and no sub-bullets becomes inline prose: `(1)~...; (2)~...; (3)~...` for ordered steps, or comma/semicolon-separated for unordered items. This includes a short procedural `lstlisting` pseudocode block — a numbered algorithm reads fine as `(1)~define params; (2)~for iteration = 1 to T: ...` and drops the `lstlisting` frame's padding entirely. (Leave a genuine multi-column `tabular` as a table — this is only for a flat list of short parallel items, not tabular data.)

   **B. Telegraphic point-form compression** (still no per-item approval — see invariant 2's exception above): rewrite full-sentence prose into point form with a fixed, meaning-preserving symbol vocabulary: `X is a Y` → `X: Y`; `X causes/leads to Y` → `X → Y` (causal/sequential) or `X ⇒ Y` (logical implication); `X and Y` → `X & Y`; drop filler articles ("the", "a") and restate-the-subject connectives ("this means that...") where the sentence reads fine without them. **The bar:** every fact, number, and relationship in the original sentence must still be present and unambiguous after compression — if shrinking a sentence would drop or blur a specific claim (not just its grammar), that sentence isn't eligible for this pass; leave it as prose, or route it through step 4's class-2 `\note{}` cut list instead, where it gets per-item approval. Apply this pass document-wide in one go rather than proposing sentence-by-sentence — the final report (step 6) should include a short 2-3 sentence before/after sample so the user can see the transform's shape without reviewing every instance.

   **C. Spacing knobs** (lower yield than A/B — use to mop up whatever's left):
   - `\columnsep`
   - `\includegraphics` width, for any image wider than it needs to be
   - table cell padding (`\tabcolsep`, `\arraystretch`)
   - vertical spacing around `\cheatsection`/`\subsection`/`\subsubsection` (the `\addvspace` amounts inside the `\cheatsection` macro, and `\titlespacing` for the others)
   - list spacing (`\setlist{...}` params), within reason
   - `\parskip`, `\abovedisplayskip`/`\belowdisplayskip` — small reductions (e.g. 0.5pt→0pt, 1.5pt→1pt) are imperceptible at 4-5pt leading but add up across a full page

   **Never in scope, ever, at any step of this workflow: `\normalsize`'s `\fontsize{...}` value, and the `geometry` package's `margin`.** These are a hard floor carried over from `to-cheatsheet`'s validated template — not a suggestion, not something "a small tweak" is fine for. See the Red Flags table below; if you notice yourself reasoning toward touching either one, stop and re-read it. This includes indirect routes to the same effect: never wrap a table in `\resizebox{\linewidth}{!}{...}` to make it fit a target width — it scales the table's glyphs, silently inflating its rendered font size past the document's body size, which is the font-floor invariant violated in spirit even though `\normalsize` itself was never touched. If a table needs to span the column width, stretch column spacing with `tabular*`+`@{\extracolsep{\fill}}` instead (see the template's example section).

   Recompile, remeasure with the "Measuring precisely" method above — page count alone can hide whether you're at 99% on every column with no margin left, or at 40% with room to spare. If pages ≤ target now: report success and stop.

4. **Content cuts**, only if step 3 still leaves it over budget. Work through these classes **in order**, one at a time, never skipping ahead:

   | Order | Class | Why this order |
   |---|---|---|
   | 1 | True duplicate/overlapping content (same point stated in two places) | Free win — no net information lost |
   | 2 | `\note{}` elaborations | `to-cheatsheet` added these liberally *because* it had no space constraint — they're supplementary by design, so the first real cut |
   | 3 | Illustrative examples beyond the core formula/definition | Nice-to-have, not the definition itself |
   | 4 | Non-essential images/diagrams (already shrunk in step 3; this is full removal) | Core formulas/diagrams should already be transcribed as text/math elsewhere |
   | 5 | Whole low-value subsections | Last resort — most destructive, always call out explicitly |

   For each class, in order:
   - Read the `.tex` and build the candidate list for that class only (quote each candidate's actual content, don't paraphrase it in the list).
   - Show the full list to the user and let them pick which individual items to cut and which to keep — **per-item, not all-or-nothing**. Do not delete anything in this class before the user has responded.
   - Apply only the approved cuts by commenting them out (`%`) rather than hard-deleting the lines — keeps every cut recoverable straight from the `.tex` if the user changes their mind later, without needing git/undo archaeology. Compression of an item the user chose to *keep* (tightening its wording, not deleting it) is allowed within this same approval round if it helps — but still only on items the user has seen and approved touching, never on anything outside the current class's shown list.
   - Recompile, remeasure. If pages ≤ target: report success and stop — do not run the remaining classes "just in case."
   - Otherwise move to the next class.

5. **Still over budget after class 5's approved cuts:** stop. Do not silently continue, and do not cross the font/margin floor. Report the final page count vs. target and everything cut so far, and ask the user directly how they want to proceed (relax the page target? allow font/margin as an explicit one-off exception? something else?).

6. **Final report** (whatever step you stopped at): output file paths (`cheatsheets/<name>.condensed.tex` / `.pdf`), final page count vs. target, and — if any content-cut classes ran — the full list of what was actually cut, grouped by class.

## Output

Always `cheatsheets/<name>.condensed.tex` and `.pdf`, alongside the original `cheatsheets/<name>.tex`/`.pdf` from `to-cheatsheet`. **Never overwrite the original** — it's the master copy with no space constraints, and the whole point of this skill is that condensing is lossy.

## Red Flags — stop and re-read the invariants

| Rationalization | Reality |
|---|---|
| "It's only fitting to 1 page, a 0.2pt font drop is a reasonable part of that" | No. Font size is never touched, full stop — a small drop is still a floor violation, not a lesser one. |
| "The margins have room, a little tighter won't hurt legibility" | Margins are fixed regardless of how much room they appear to have. That judgment call already happened when the template was validated — the current baseline (0.05in) is already the floor, not a starting point to shave further. |
| "I can see these two items are obviously redundant, I'll just cut one and mention it in the report" | Report-after-the-fact is not approval. Show it as a candidate and wait, even when it's obvious to you. |
| "The user said 'condense to N pages,' that implicitly authorizes typographic tightening" | It authorizes running this workflow, not skipping its approval gates or its font/margin floor. Scope the authorization to what was actually asked. |
| "I'll batch all five cut classes into one candidate list to save round-trips" | Classes run in order because each one is only shown if the previous one wasn't enough — jumping ahead risks cutting a whole subsection when a few duplicate lines would've sufficed. |
| "A `.condensed.tex` already exists, but re-copying the master is the simplest way to pick up new sections" | No — the existing file's prior cuts/rewrites live nowhere else (no git, no backup). Copying over it is a silent, irreversible deletion of already-approved work. Diff and append per step 2 instead. |
| "I changed `\fontsize` and recompiled with no errors, so it must have applied" | Not necessarily — a non-standard size without `lmodern` logs a quiet "not available" warning and silently substitutes a different size. "No errors" isn't proof; grep the log for "not available" and measure the actual output with `pdfplumber`. See "Custom font-size boilerplate." |
| "The rendered PNG looks about the same size as before, so my font edit had no effect" | Or it did apply and you're misjudging pixels by eye — either way, don't resolve it by squinting harder. Measure with `pdfplumber`. |
| "This is a one-off fix for this specific cheatsheet, I'll just patch this file's preamble" | If `\normalsize` is changing to a non-standard size, apply the full "Custom font-size boilerplate" (lmodern + operator redefinitions) every time, in every project — both bugs are silent and will resurface identically elsewhere, not just in the file you're looking at right now. |
| "I'll jump straight to cutting duplicate content, it's the obvious first move" | Usually the smallest yield of everything available — measured in validation at roughly 25× less than step 3's lossless rewriting. Exhaust step 3 first: it needs no approval, is faster to apply, and there's real risk of cutting a whole subsection in step 4 when a run-in heading or a flattened equation would have closed the gap for free. |
| "Telegraphic compression reworded a sentence, so I need per-item approval like a content cut" | Not under this skill's invariant-2 exception — it's a formatting transform as long as every fact/number/relationship survives compression. Apply it directly, document-wide; only route a sentence through step 4's approval gate if compressing it would actually blur a specific claim. |

## Reference

- [${CLAUDE_PLUGIN_ROOT}/references/latex-template.tex](../../references/latex-template.tex) — the template whose macros (`\cheatsection`, `\note{}`, `\rihead{}`, `\needsreview{}`, `multicols*`) this workflow tunes. Read it if you need to confirm what a knob currently is before nudging it.
- `${CLAUDE_PLUGIN_ROOT}/references/compile.sh` — reused directly for every compile/measure cycle in this workflow.
