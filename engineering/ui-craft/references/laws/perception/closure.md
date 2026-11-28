---
name: Law of closure
slug: closure
group: perception
aliases: [gestalt closure, implied shape, completion, peek, cut-off content]
baseline: false
applies_when:
  - horizontally scrolling rows, carousels, overflow containers
  - minimalist icons and logos built from incomplete shapes
  - progress rings and partial indicators
  - signalling that more content exists below or beside the viewport
skip_when:
  - a shape must be read precisely (data, technical drawings); ambiguity is a bug there
tensions:
  - pragnanz: closure lets you remove strokes, but too little form becomes ambiguous.
  - scanning-patterns: content cut exactly at the fold with no peek looks like the end of the page.
related: [pragnanz, figure-ground, continuity, scanning-patterns]
---

# Law of closure

> People fill in gaps to see a complete shape, and treat a partly visible thing as a whole thing that continues.

## Intent
The brain completes incomplete forms automatically: a circle with a gap still reads as a circle, and a card cut off at the screen edge reads as one card of a row that continues. This lets designs say more with less, and it is the most reliable way to signal "there's more here".

The most practical use is the **peek**. A horizontal list that shows the next item half cut off invites a swipe; a list that ends exactly at the container edge looks complete, and people never discover the rest. Likewise, content that starts just above the fold invites scrolling, while a full-height hero with a hard bottom edge can look like the whole page.

## When it matters
- **Mobile**: horizontal scrollers and carousels depend on visible peeks.
- **Long pages**: the fold must leak content to invite scroll.
- **Icons and marks**: minimal glyphs at small sizes.

## When it doesn't
Precise information: charts, diagrams and forms should not rely on people filling in gaps.

## Apply
- In horizontal scrollers, size items so the last visible one is cut by 20–40% of its width.
- Let the first screen leak: the next section or product view should start before the bottom edge.
- Avoid hard full-height sections with nothing past the fold unless there is an explicit scroll cue.
- Simple icons may use open shapes, but keep them recognisable at 16px.

## Smells
- Horizontal scroll containers where items end exactly at the edge, hiding that more exist. [render]
- Hero filling exactly 100vh with an empty band below the content and no hint of more. [render]
- Carousels relying only on small dots to show more content exists. [render]

## Examples
- Good: a mobile "Recent files" row showing two full cards and a third cut at 30%, inviting a swipe.
- Bad: a feature carousel with three full cards and arrows hidden until hover. On touch, nobody finds slide four. Fix: show a peek of the fourth card and allow swipe.

## Sources
- Koffka, K. (1935). Principles of Gestalt Psychology.
- Nielsen Norman Group, "The Illusion of Completeness": https://www.nngroup.com/articles/illusion-of-completeness/
