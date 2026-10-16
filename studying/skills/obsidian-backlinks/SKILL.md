---
name: obsidian-backlinks
description: Use when the user explicitly asks to add backlinks, cross-links, or "See Also" navigation between concepts within a single Obsidian note, connecting a later mention of a concept back to the heading earlier in the same file where it was already explained.
---

# Obsidian Backlinks

## Overview

Given one Obsidian note whose `#`/`##`/`###`/`####` headings form an outline, link later mentions of a concept back to the earlier heading that already explains it — using Obsidian's `[[#Heading]]` same-file heading link — without ever rewording the note's existing text.

**Manual only.** Only run this when the user explicitly asks to add backlinks to a specific note. Do not run it proactively while writing or editing notes for other reasons.

## When to Use

- One growing notes file (e.g. a semester's running lecture notes) where later sections reference concepts a heading earlier in the *same file* already explains, and the user wants those references clickable in Obsidian.
- Not for cross-file/vault-wide linking — this technique is self-referential within one file only.
- Not for concepts that have no heading anywhere in the file — don't invent link targets.

## Core Pattern

Two mechanisms, and nothing else touches existing prose:

1. **Inline link** — when a concept's surface text already appears naturally inside a sentence, wrap it: `[[#Heading Text]]`. If the surface form in the prose doesn't exactly match the heading text (plural, inflection, casing), alias it instead of rewording: `[[#Overfitting|overfit]]`. Link only the **first natural occurrence per prose block** — don't chase every repeat, that's clutter, not navigation.
2. **See Also** — appended as the last line of a prose block, for earlier concepts the block clearly relates to/depends on but that never got named naturally enough to inline-link. Never list a concept here that already got an inline link in the same block.

```
Before: Unlike n-gram models, it does not require explicit smoothing, since the
network can generalize to unseen contexts, avoiding the sparsity issues that
add-one smoothing was designed to address.

After:  Unlike [[#N-gram Models|n-gram models]], it does not require explicit
[[#Smoothing|smoothing]], since the network can generalize to unseen contexts,
avoiding the sparsity issues that [[#Add-One Smoothing|add-one smoothing]] was
designed to address.

Because it is trained with gradient descent, we must be careful the model does
not [[#Overfitting|overfit]] the training data...

See Also: [[#Dropout]]
```//`Dropout` was discussed but never named in the prose — added via See Also, not forced inline.

## Implementation

1. **Read the whole file.** Build an ordered list of headings: level, text, position, and parent chain (e.g. `Add-One Smoothing` → parent `Smoothing`).
2. **Note duplicate heading text.** Flag any heading text that repeats elsewhere in the file, and record each occurrence's parent chain for step 6.
3. **Walk prose blocks top to bottom** (a prose block = the text directly under one heading, up to the next heading of equal-or-shallower level — a parent heading counts too if it has its own body text before its first child heading). For each block:
   - Find which *earlier* headings (backward only — never link to a heading below the current position) this block's content relates to.
   - For each: if its exact text (or a simple inflection of it) appears verbatim in the block's prose, wrap that first occurrence — `[[#Heading]]` or aliased `[[#Heading|surface text]]`. Do not reorder, rephrase, or otherwise edit the sentence around it.
   - For any related earlier concept that has no natural namable spot in the prose, queue it for that block's "See Also" instead of forcing an inline link.
4. **Bottom-up dedup for See Also.** Track, per subtree, which concepts have already been surfaced (inline or See Also) in descendant blocks. When a parent heading has its own prose and needs a See Also, drop any concept already surfaced by a child section — only list what's newly relevant at that level.
5. **Forward references:** if a concept is only explained by a heading *below* the current position, leave it unlinked. This is a backlink tool, not a general cross-reference tool.
6. **Duplicate headings:** Obsidian resolves `[[#Heading]]` against every heading in the *whole file*, not just the ones "valid so far" from the reader's position. So once step 2 marks a heading's text as duplicated anywhere in the file, **every** inline link or See Also entry that targets that text, anywhere in the file, must use the disambiguated parent-path form — `[[#Parent Heading#Heading]]`, walking up the parent chain until unique. This applies even when only one of the duplicates is backward-reachable at the current position: "only one is reachable from here" is about which concept you *mean*, not about whether the bare link text is safe to write — a bare `[[#Heading]]` is still ambiguous to Obsidian if the text repeats elsewhere in the file. Only fall back to skip-and-flag-in-summary if the full parent chain is still ambiguous (same text *and* same parent chain).
7. **Mention refers to multiple earlier definitions at once** (e.g. "across both lectures, X was a theme" where X was defined twice): don't pick one arbitrarily — either alias-link both via their disambiguated paths, or move it to a See Also listing both, whichever reads more naturally.
8. **Report a run summary**: every inline link added, every See Also entry added, and anything flagged as ambiguous or skipped (with why) so the user can rename a heading to resolve it if they want it linkable.

## Quick Reference

| Situation | Action |
|---|---|
| Concept named verbatim in prose, earlier heading exists | Inline-wrap first occurrence: `[[#Heading]]` |
| Surface text differs from heading text (inflection/plural) | Alias: `[[#Heading\|surface text]]` |
| Concept relates but isn't named in prose | Add to block's "See Also" line |
| Same concept repeats later in same block | Leave repeats unlinked — one link per block is enough |
| Heading is below current position (forward reference) | Leave unlinked — backward only |
| No heading exists anywhere for the concept | Leave unlinked — never invent a target |
| Duplicate heading text, different parents | Disambiguate: `[[#Parent#Heading]]` |
| Duplicate heading text, same parent chain too | Skip + flag in run summary, don't guess |
| Child section already surfaced a concept | Omit from parent's See Also (bottom-up dedup) |

## Common Mistakes

- **Paraphrasing a sentence to create a link opportunity.** Only wrap text that's already there verbatim (or aliased). If the concept isn't named, it goes in See Also, not a rewritten sentence.
- **Linking every repeat of a term in a block.** One inline link per block, at the first natural occurrence.
- **Linking forward** to a heading that appears later in the file. Backward only, always.
- **Silently picking a target for a duplicate heading.** Try the parent-path disambiguation first; only flag if that still can't resolve it.
- **Writing a bare `[[#Heading]]` because "the other duplicate isn't backward-reachable from here anyway."** Obsidian matches heading text file-wide, not by narrative position — if the text is duplicated *anywhere* in the file, every link to it needs the parent-path form, even where only one duplicate is currently a valid backward target.
- **Repeating a child's See Also entries in the parent's See Also.** Dedupe bottom-up — a concept only needs to be surfaced once per branch.
- **Adding a See Also entry for something already inline-linked in the same block.** Redundant — See Also is only for the leftover, unnamed-in-prose set.
