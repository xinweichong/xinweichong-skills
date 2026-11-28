---
name: Law of common region
slug: common-region
group: perception
aliases: [enclosure, cards, containers, panels, boxes]
baseline: false
applies_when:
  - groups that must stay distinct even when packed tightly (dashboards, widgets, comparison tables)
  - content that scrolls or reflows so spacing alone can't hold groups together
  - a group needs to read as one object that can be moved, selected or acted on as a whole
skip_when:
  - spacing already separates groups clearly; boxes would only add lines
  - the content is a single flowing document (articles, docs)
tensions:
  - proximity: the cheaper grouping tool. Use space first; add a region when space is not enough.
  - pragnanz: every border is a shape to process. Nested regions quickly become visual noise.
  - cognitive-load: card-everything layouts multiply edges and make scanning harder.
related: [proximity, uniform-connectedness, figure-ground, visual-hierarchy]
---

# Law of common region

> Things inside the same bounded area are seen as a group, even if they are far apart or look different.

## Intent
A boundary (border, background fill, card) is a strong grouping signal: it overrides proximity and similarity. Two items far apart in one box are seen as related; two items close together in different boxes are seen as unrelated. That strength is why it is useful, and why it is overused.

It earns its place when a group has to behave as an object: a card that is clicked as a whole, a widget that can be dragged, a pricing tier compared side by side, a panel that stays distinct while the page around it scrolls. It also helps when density forces groups so close that spacing ratios can't do the work.

When every group already reads by spacing, adding boxes buys nothing and costs a lot. Each region adds edges, padding and a level of nesting. Cards inside cards inside panels is one of the most recognisable signs of generated UI: structure expressed through containers instead of layout.

## When it matters
- **Dashboards and multi-widget views**: independent modules with different content types.
- **Comparison layouts**: pricing tiers, plan cards, product options.
- **Selectable groups**: radio cards, selectable list items, where the whole area is the target.

## When it doesn't
Reading content, settings lists, forms with clear sections, and navigation. Spacing and headings group these better than boxes.

## Apply
- Use a region only when the group is an object (clickable, movable, comparable) or when spacing alone fails at the required density.
- One level of region. No card inside a card; use spacing, a divider or a subtle background step inside a card instead.
- Prefer the quietest boundary that works: a background step from the neutral ramp, or a hairline at 6–10% opacity, before a shadow, and never both a border and a large soft shadow.
- When the region is the target, the whole region is clickable and has hover/focus states (see [fitts-law](../interaction/fitts-law.md)).
- Region padding follows density: 16 compact, 20–24 standard cards.

## Smells
- Cards nested inside cards or panels inside panels. [code, render]
- Every section of a page wrapped in a bordered, shadowed card even though it is one flowing page. [render]
- Border plus wide soft shadow on the same element (the "ghost card"). [code]
- Boxes whose contents are not related or don't act together. [render]
- Regions drawn with coloured or glowing borders. [code, render]

## Examples
- Good: a pricing page with three tier cards on a neutral background; the whole card is selectable and the recommended one differs by a single accent border.
- Bad: a settings page where each setting row sits in its own bordered card inside a section card inside a page card. Fix: one page surface, sections separated by 40px and a heading, rows divided by hairlines.

## Sources
- Palmer, S. E. (1992). Common region: a new principle of perceptual grouping. Cognitive Psychology 24(3).
- Laws of UX, "Law of Common Region": https://lawsofux.com/law-of-common-region/
