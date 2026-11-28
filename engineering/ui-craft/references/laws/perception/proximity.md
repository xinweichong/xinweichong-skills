---
name: Law of proximity
slug: proximity
group: perception
aliases: [gestalt proximity, grouping by space, spacing hierarchy]
baseline: true
applies_when:
  - any screen with more than one group of controls, fields or content
  - forms, settings pages, cards, sidebars, toolbars, data-dense dashboards
  - a label must be read as belonging to one input, value or section and not its neighbour
skip_when:
  - never skipped outright; on a single-purpose screen with one group it reduces to "keep the label next to its thing"
tensions:
  - common-region: borders and backgrounds also group; when spacing alone already groups clearly, adding boxes is noise. Prefer space first, add a region only when groups must survive dense packing or scrolling.
  - cognitive-load: generous between-group space costs density; on expert, high-frequency tools tighten all steps proportionally rather than collapsing the inside/between ratio.
related: [common-region, similarity, uniform-connectedness, visual-hierarchy, working-memory-chunking]
---

# Law of proximity

> Things placed close together are seen as belonging together, before anyone reads a word.

## Intent
Grouping is pre-attentive. The visual system clusters nearby elements in the first fraction of a second, long before the person reads labels or works out meaning. Spacing is therefore not decoration; it is the first and cheapest statement a screen makes about its structure. When the spacing tells one story and the content tells another, people have to read everything to resolve the conflict, and they get it wrong anyway.

The failure modes are concrete. A label equidistant between two inputs gets attached to the wrong one. A section heading floating exactly between two sections reads as the footer of the first. A list with uniform gaps everywhere reads as one undifferentiated wall, so the person cannot find where one thing stops. Each costs a re-read, and in forms, a mis-entered field.

The underlying rule is a ratio, not a number: space **inside** a group must be visibly smaller than space **between** groups. Absolute values follow density; the ratio carries the meaning.

## When it matters
- **Forms and settings**: highest stakes. Misattributed labels cause wrong data entry. Every field needs its label closer to it than to any other field.
- **Dense expert tools** (dashboards, admin, IDE-like apps): people scan rather than read, so structure must come from space. Keep the ratio even when all values shrink.
- **Novice or infrequent users**: they lean on visual grouping more because they lack a mental model of the layout; make group breaks generous.
- **Mobile**: less room means groups collapse first. Protect the between-group gap before cutting padding inside controls.

## When it doesn't
It always operates, so the question is only how much effort to spend. On a screen with one group (a login form with two fields and a button) it is just "label next to input, button attached to the form". Do not invent extra groups to have something to space.

## Apply
- Pick inside and between steps from the spacing scale with a ratio of about **1:2 to 1:3**. Typical: 8 inside / 24 between for a form; 4 inside / 12 between in a dense nav; 16 inside a card / 24–32 between cards.
- A label sits closer to its own field than to the field above: e.g. 4–8 below the label, 16–24 above it.
- A section heading sits closer to its own content than to the section above: e.g. 32–48 above, 8–12 below. This is the most commonly broken rule in generated UI.
- Related actions (Save / Cancel) share one small gap (8); a destructive action is separated from them by a larger gap or moved to another zone.
- Helper and error text sits directly under its field (4), never at the bottom of the form.
- Use one spacing scale (4px base) so the steps are recognisably different; see [weber-fechner](../attention/weber-fechner.md) for why near-equal steps fail.

## Smells
- Section heading equidistant from the content above and below it. [render, measure]
- Uniform gap between every element in a long list or form, so no groups are visible. [render, measure]
- Field label as close to the previous field as to its own. [render, measure]
- Error or helper messages collected far from the fields they describe. [code, render]
- Destructive action sitting in the same tight cluster as Save. [render]
- Many one-off spacing values (`mt-[13px]`, `gap-[18px]`) so no consistent inside/between ratio exists. [code, measure]
- Borders or cards added around groups that spacing already separates. [render]

## Examples
- Good: a settings page where each section has a heading 40px below the previous section and 8px above its first row, rows 12px apart. Sections read as blocks without any borders.
- Bad: a sign-up form with `space-y-4` on every element, headings included. "Billing address" reads as the last line of the personal details block, and people skip it. Fix: 8 between label and field, 16 between fields, 40 above each section heading.

## Sources
- Wertheimer, M. (1923). Laws of organization in perceptual forms. (Gestalt grouping principles.)
- Laws of UX, "Law of Proximity": https://lawsofux.com/law-of-proximity/
- Palmer, S. E. (1992). Common region: a new principle of perceptual grouping. Cognitive Psychology 24(3). (Interaction with region.)
