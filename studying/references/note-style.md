# Note Style Guide

Terminology and phrasing conventions mined from the user's own lecture notes (`CS4263`, `CS4248`, `CS4223`, `CS5224` `* Notes.md`). Use this to phrase cheatsheet prose in the user's own voice/terminology — **not** to replicate their nested-bullet/fragment structure, which is a live-note-taking artifact, not a stylistic preference. Cheatsheet prose stays in the existing template's condensed-sentence form; only word choice, framing, and labels should draw from here.

## Comparison framing: "X vs Y"
The user reaches for a literal "vs" heading/phrase to introduce any contrast, rather than "compared to" or a full sentence.
- "RISC vs CISC", "Single vs Multi", "Fully vs partially observable", "Tree vs Graph Search", "Horizontal vs Vertical Comparison"
- Apply: when a cheatsheet section is fundamentally a contrast between two things, title/open it "X vs Y", not "Comparing X and Y".

## ALL-CAPS for logical/conditional emphasis
Capitalizes specific connector/qualifier words — not random nouns — to flag the load-bearing logical condition or contrast in a sentence: `BUT`, `ONLY IF`, `MUST`, `NEVER`, `HOWEVER`, `THEREFORE`, `EXACTLY THE SAME`, `IDEALLY`, `WHILE`.
- "Chip density is increasing 2x every 2 years BUT clock speed is not"
- "Execution outcome must be EXACTLY THE SAME as sequential execution"
- "IDEALLY, avoid under and over provisioning"
- Apply: when converting to `\textbf{}`, prefer bolding the connector/conditional word itself (not just the noun) if that's where the user's own note put the emphasis.

## Disambiguation asides ("not the same as X")
Explicitly calls out when two similar-looking terms are NOT interchangeable, usually right after introducing the second term.
- "NODE not state -> includes the path taken" / "Not the same as State: State is environment repr.; Node represents path traversed"
- "Not the same as observability, as the environment may be fully observable... but it just does not know what will happen"
- Apply: when a cheatsheet topic has two easily-confused terms, keep this explicit "X is not Y" framing rather than only defining each separately.

## "e.g."/"E.g." for concrete instances
Near-universal pattern: abstract definition first, then an immediate example, usually its own line starting `e.g.` (mid-bullet) or `E.g.` (bullet-initial). Rarely embeds the example clause inside the defining sentence.
- "Bigram approximation, we only consider the word and its preceding word"
- "e.g. Reaganomics, Trumponomics, kaypohism, etc rare words"
- Apply: keep examples short and appended, don't weave them into the definition's main clause.

## Rhetorical-question sub-headers
Poses the motivating question as a heading before answering it, rather than a declarative title.
- "Why has it been growing so fast?", "What has been preventing the Free Lunch?", "Is A* Optimal Under Graph Search (Version 1)?"
- Apply: for a section whose entire point is resolving one question, title it as that question.

## Recurring signpost labels (reuse these words verbatim)
The user already has a personal, consistent vocabulary of aside/subsection labels — treat these as first-class `\rihead{}`/`\subsubsection{}` labels rather than inventing synonyms:
`Motivation(s)`, `Challenges`, `Advantages`, `Disadvantages`, `Resolution`, `Implementation`, `Properties`, `Summary`, `Practical Problem`, `Step by Step`, `Key Idea`, `General Idea`, `Assumptions`.
- Apply: e.g. don't relabel their "Disadvantages" as "Drawbacks" or "Limitations" — match their own label.

## Acronym-expansion convention
Introduces a term either as `ACRONYM (Full Expansion)` or names the full term once then always abbreviates. Consistently keeps the acronym visible after first use rather than dropping it.
- "ILP defines the number of instructions that can be executed in parallel", "ARF (Architected Register File)", "RRF (Rename Register File)"
- Apply: keep both acronym and expansion on first mention; use the acronym alone thereafter, matching whichever the user's own notes settled on for that term.

## "IF ... THEN" / "Given X" conditional setup
Prefers explicit conditional framing over embedding the condition as a subordinate clause — mirrors how they think through proofs/algorithms.
- "IF training set is closer to test set, then better predictive power"
- "Given a corpus with vocabulary V, the number of probabilities needed..."
- Apply: for any conditional/derived claim, keep the "Given X" / "IF X, THEN Y" shape rather than rewriting as a single flowing sentence.

## Chain-of-consequence arrows
Uses `->` inline (not only in diagrams) to show a causal or sequential chain concisely: "Program -> compiled into -> assembly code -> translated into -> binary". In cheatsheet prose this becomes `$\to$`, not "leads to" or "results in" spelled out — the arrow itself is the user's preferred connective, more so than the words it'd replace.

## Self-directed markers — must be resolved, never transcribed
The user leaves explicit flags for themselves/an agent mid-note when something needs expanding, verifying, or is unfinished: `FOR AGENT`, `FOR AGENT PLEASE ELABORATE...`, `PLACEHOLDER ... IF NOT FILLED`, `** To fill up`.
- **Apply: treat these as an explicit work order, not content to reproduce.** When one is encountered in source notes: resolve it (using the source PDF/slides) if you have grounding to do so accurately, and if not, surface it explicitly in the final report to the user rather than silently carrying the placeholder text into the cheatsheet.
