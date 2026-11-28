---
name: Natural mapping
slug: natural-mapping
group: interaction
aliases: [mapping, spatial correspondence, control-effect relationship, direct manipulation]
baseline: false
applies_when:
  - controls that change something spatial or ordered: sliders, steppers, sort controls, layout tools
  - controls placed apart from the thing they affect (toolbars, side panels)
  - reordering, alignment and positioning tools
  - toggles and switches with on/off states
skip_when:
  - purely abstract actions with no spatial or ordered meaning (Export, Share)
tensions:
  - jakobs-law: established conventions win even when imperfectly mapped (e.g. scroll direction on platforms).
  - proximity: the best mapping is usually putting the control next to what it controls.
related: [mental-models, affordances-signifiers, proximity, jakobs-law]
---

# Natural mapping

> Controls should be laid out like the things they affect, so the relationship is obvious without labels.

## Intent
Norman's stove example: four burners in a square, four knobs in a row, and nobody knows which knob controls which burner. Arrange the knobs like the burners and the problem disappears. On screens, natural mapping means a control's position, direction and form mirror its effect: a slider that moves right to increase, alignment buttons drawn like the alignment, a volume control that goes up to get louder, a toolbar placed next to the element it edits.

When mapping is arbitrary, people must learn and remember it, and they make errors under pressure. When it is natural, the control explains itself.

## When it matters
- **Editors and design tools**: alignment, layering, ordering, positioning.
- **Settings with ranges or directions**: brightness, volume, sort order.
- **Contextual actions**: actions placed near their object rather than in a global toolbar.

## When it doesn't
Abstract actions without a spatial meaning; there, clear labels and conventions do the work.

## Apply
- Put controls next to the object they affect (inline edit, row actions, contextual toolbars).
- Direction matches effect: right/up increases, left/down decreases (in LTR cultures).
- Reorder via drag handles on the items themselves rather than separate up/down buttons elsewhere.
- Toggles show the state they're in and switch towards "on" in the conventional direction (right on).
- Sort controls on table column headers, not in a separate panel.
- Previews update live as controls change.

## Smells
- Global toolbar actions acting on a selection that's far away on screen. [render]
- Sort or filter controls disconnected from the columns they act on. [render]
- Up/down arrows that move items in the opposite visual direction. [code]
- Toggles whose on/off state is unclear without reading a label. [render]

## Examples
- Good: a table where clicking a column header sorts by it, with the arrow showing direction.
- Bad: an image editor with alignment controls labelled "Option A/B/C" in a side panel. Fix: icon buttons that draw the alignment, placed in a toolbar attached to the selection.

## Sources
- Norman, D. A. (2013). The Design of Everyday Things, revised ed. Basic Books. (Mapping.)
- Interaction Design Foundation, "Mapping": https://www.interaction-design.org/literature/topics/mapping
