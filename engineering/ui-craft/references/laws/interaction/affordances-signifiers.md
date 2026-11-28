---
name: Affordances and signifiers
slug: affordances-signifiers
group: interaction
aliases: [clickability, perceived affordance, discoverability, interactive cues, flat design problems]
baseline: false
applies_when:
  - any interactive element: buttons, links, cards, inputs, drag handles, toggles
  - flat or minimal visual styles where cues are easily removed
  - gesture-based or hidden interactions (swipe, long-press, hover-only)
skip_when:
  - never skipped for interactive elements
tensions:
  - occams-razor: stripping borders and underlines simplifies but can erase the signifier.
  - aesthetic-usability: ghost buttons and plain-text links look clean and get missed.
  - similarity: non-interactive things must not share interactive styling.
related: [jakobs-law, similarity, fitts-law, mental-models, natural-mapping]
---

# Affordances and signifiers

> An affordance is what an element lets you do; a signifier is the visible cue that tells you so. Interfaces only have signifiers.

## Intent
Don Norman's distinction matters on screens: every pixel can be clicked, so the real question is whether people can **tell** what is interactive and what will happen. Signifiers carry that: a button's shape and fill, a link's colour and underline, an input's border, a drag handle's grip dots, a cursor change, a focus ring.

When signifiers are weak, people miss features (flat text that is actually a link) or click things that do nothing (a card styled like the clickable ones that isn't). Both erode confidence. Hidden interactions (swipe to delete, long-press, hover-only actions) are discoverable only through convention or teaching, so they need a visible alternative.

## When it matters
- **Flat, minimal styles**: the more decoration is removed, the more deliberate signifiers must be.
- **Touch**: no hover means no hover-revealed cues.
- **Infrequent users**: they rely on visible cues, not learned gestures.

## When it doesn't
Never for interactive elements. For static content, the rule inverts: avoid false signifiers.

## Apply
- Buttons look pressable: filled or outlined, with padding and a label that's a verb.
- Links are visually distinct from body text (colour plus underline in running text).
- Every interactive element has hover, focus-visible, active and disabled states.
- `cursor: pointer` on clickable non-link elements; real `<button>` and `<a>` elements, not `div onClick`.
- Hover-only actions must also be reachable on touch and keyboard (visible on focus, or in an overflow menu).
- Hidden gestures always have a visible equivalent (swipe to delete plus a delete button or menu item).
- Disabled controls explain why they're disabled (tooltip or helper text) when that isn't obvious.

## Smells
- `div`/`span` with onClick handlers instead of `button`/`a`. [code]
- Ghost buttons with no border or fill that look like labels. [render]
- Links in running text with no underline and low colour contrast from body text. [render, measure]
- Missing hover/focus styles; `outline: none` with no replacement. [code]
- Actions visible only on hover in a touch-capable layout. [code, render]
- Static cards or labels styled like buttons or chips. [render]

## Examples
- Good: list rows with a visible kebab menu on every row (not only on hover) and a full-row hover tint that signals the row opens.
- Bad: a settings page where "Change" is plain grey text identical to the labels around it; people look for an edit button. Fix: style it as a link or a secondary button.

## Sources
- Norman, D. A. (2013). The Design of Everyday Things, revised ed. Basic Books. (Affordances vs signifiers.)
- Nielsen Norman Group, "Beyond Blue Links: Making Clickable Elements Recognizable": https://www.nngroup.com/articles/clickable-elements/
