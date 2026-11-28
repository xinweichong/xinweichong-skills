---
name: Law of continuity
slug: continuity
group: perception
aliases: [good continuation, alignment, visual flow, lines of sight]
baseline: false
applies_when:
  - multi-column layouts, tables, forms with many fields
  - lists of icons and labels, navigation menus
  - charts with lines and trends
  - guiding the eye from headline to action
skip_when:
  - intentionally broken layouts for emphasis (still keep the reading path clear)
tensions:
  - von-restorff: breaking alignment is a way to make something stand out; use it once, on purpose.
related: [scanning-patterns, visual-hierarchy, uniform-connectedness, proximity]
---

# Law of continuity

> The eye follows the smoothest path: elements arranged on a line or curve are seen as related and in sequence.

## Intent
Eyes prefer to keep going in the direction they are moving. Elements that sit on a shared line (a left edge, a baseline, a column) are read as a set and scanned in order. That is why alignment matters so much: every element that steps off the line breaks the flow and forces a re-fixation.

Good alignment produces invisible lines that carry the eye through a screen in the intended order: headline, supporting text, action. Ragged alignment, stray nudges and centred items mixed with left-aligned ones make the eye jump and lose its place.

## When it matters
- **Forms and tables**: scanning columns of labels and values depends on shared edges.
- **Navigation lists**: icons in one column, labels on one line.
- **Long reading paths** on landing pages.

## When it doesn't
Short, isolated elements. A single centred title over a centred button is fine.

## Apply
- Minimise distinct alignment lines; prefer one strong left edge per column.
- Numbers right-aligned with `tabular-nums` so digits line up.
- Icons in one fixed-width column so labels share a start line.
- Left-align multi-line text; centre only short one- or two-line blocks.
- Remove stray transforms and odd margins that nudge single items off the line.
- Line charts: smooth, continuous lines for trends; avoid breaking the line except where data is missing, and show the gap honestly.

## Smells
- Labels in a nav or list starting at different x positions because icons have different widths. [render, measure]
- A mix of centred and left-aligned blocks in one section. [render]
- Numbers left-aligned in a table column. [code, render]
- One-off `translate`/margin nudges on single elements. [code]

## Examples
- Good: a settings form with labels and inputs on two clean columns, helper text aligned under the input edge.
- Bad: a feature list where each row's emoji is a different width, so the text starts at four different positions. Fix: fixed 16px icon box and 8px gap.

## Sources
- Wertheimer, M. (1923). Laws of organization in perceptual forms.
- Interaction Design Foundation, "The Law of Continuity": https://www.interaction-design.org/literature/topics/gestalt-principles
