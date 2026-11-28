---
name: Occam's razor
slug: occams-razor
group: complexity
aliases: [simplicity, law of parsimony, remove what isn't needed, less is more]
baseline: false
applies_when:
  - reviewing a screen for elements that don't earn their place
  - choosing between two designs that both meet the goal
  - decorative-heavy or feature-heavy screens
skip_when:
  - removing an element would remove a signifier, label or context people need
tensions:
  - affordances-signifiers: minimalism often strips the cues that make things usable.
  - recognition-over-recall: removing labels converts recognition into recall.
  - teslers-law: removing UI doesn't remove complexity; it may move it to the user.
  - aesthetic-usability: rich moments earn their place when they carry meaning.
related: [pragnanz, cognitive-load, pareto, progressive-disclosure, teslers-law]
---

# Occam's razor

> Among designs that achieve the goal equally well, choose the one with the fewest elements and assumptions.

## Intent
Every element on a screen costs attention, maintenance and a chance to be misunderstood. An element earns its place only if removing it would make the screen worse for the person's goal. Applying the razor is a discipline of asking, element by element: what is this for, and what happens if it goes?

This is the law that removes AI slop: decorative glows, redundant icons beside every label, badges, duplicated actions, filler copy, ornamental backgrounds and sections that restate what the hero said. It is not a mandate for emptiness. The razor cuts elements that don't serve a goal; it keeps everything that does, including rich content that carries meaning.

## When it matters
- **Generated or template-derived UIs**: they accumulate decoration by default.
- **Mature products**: features pile up; periodic pruning keeps them usable.
- **Small screens**: every element costs more space.

## When it doesn't
When the "extra" element is a signifier, label, state or piece of context people need. Removing those makes things harder, not simpler.

## Apply
- For each element, name its job. If you can't, remove it.
- Remove duplicates: the same action in two places in one view, icons that repeat their label, headings that repeat the page title.
- Remove decoration that doesn't carry meaning (gradients, glows, blobs, ornamental icons).
- Prefer one clear sentence to a heading, a subheading and a paragraph saying the same thing.
- Keep labels, states, help text and signifiers even when they feel "busy"; style them quietly instead.
- When two designs work equally well, ship the one with fewer parts.

## Smells
- Decorative icons on every heading, card title or list item. [code, render]
- The same action offered twice in one view. [render]
- Sections that restate the hero copy. [render]
- Decorative backgrounds, blobs, glows, gradient overlays. [code, render]
- Filler copy ("Unlock the power of…") that says nothing specific. [render]

## Examples
- Good: a settings row that is just label, current value and a chevron, with nothing decorative.
- Bad: a feature section where each card has an emoji, a gradient icon tile, a heading, a subheading, a paragraph and a "Learn more →" link to the same page. Fix: heading plus one specific sentence per card, one link at the end.

## Sources
- William of Ockham (14th c.), principle of parsimony.
- Laws of UX, "Occam's Razor": https://lawsofux.com/occams-razor/
