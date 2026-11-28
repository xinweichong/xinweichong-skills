---
name: Figure-ground
slug: figure-ground
group: perception
aliases: [foreground and background, layering, elevation, modal overlay, depth]
baseline: false
applies_when:
  - modals, popovers, drawers, toasts, menus layered over content
  - text or UI placed over images or video
  - dark themes and elevation systems
  - backgrounds with texture, gradients or imagery
skip_when:
  - flat single-layer pages with plain backgrounds; nothing competes
tensions:
  - aesthetic-usability: decorative backgrounds compete with content for "figure".
  - accessibility-pour: text over images often fails contrast.
related: [visual-hierarchy, common-region, pragnanz, accessibility-pour]
---

# Figure-ground

> People split every scene into a figure they attend to and a ground they ignore; design decides which is which.

## Intent
The eye instantly separates what's "in front" from what's "behind". Content should be the figure and the surrounding chrome the ground. When the ground is busy, saturated or textured, it competes for figure status and people struggle to settle on what to look at.

Layered UI depends on this. A modal works because the dimmed page behind it becomes ground; a menu works because it sits clearly above the content. When layers have similar tone, weak separation or no scrim, people can't tell what's active and click the wrong layer.

Text over imagery is the most common failure: the image is meant to be ground, but bright and busy regions break the text apart.

## When it matters
- **Overlays**: modals, drawers, popovers, command palettes.
- **Hero sections with imagery** and text over photos.
- **Dark themes**: depth must come from surface steps, since shadows barely show.

## When it doesn't
Plain, single-surface layouts. There, the ground is already quiet.

## Apply
- Keep backgrounds quiet and low-contrast so content wins figure status.
- Overlays: a scrim behind modals (dark at 40–60% opacity, or a blur), a clear surface step, and focus moved into the overlay.
- Elevation: on light themes, small neutral shadows; on dark themes, lighter surface steps and hairlines instead of shadows.
- Text over images: place it on a calm, empty region of the image or add a gradient scrim behind it, and verify 4.5:1 contrast at the worst point.
- Limit layers on screen at once to two (page plus one overlay).

## Smells
- Modals with no scrim or a near-transparent one, so the page behind looks interactive. [render]
- Text over busy image regions with no scrim. [render, measure]
- Patterned, gradient or animated backgrounds behind dense content. [code, render]
- Popovers with the same background as the page and no border or shadow. [render]
- Stacked overlays (modal over drawer over popover). [render]

## Examples
- Good: a command palette opening over a dimmed, slightly blurred page, on a raised surface with a hairline border.
- Bad: a dashboard on a mesh-gradient background where white cards and gradient fight for attention. Fix: a flat neutral background, the cards as the figure.

## Sources
- Rubin, E. (1915/1921). Visuell wahrgenommene Figuren.
- Interaction Design Foundation, "Figure/Ground": https://www.interaction-design.org/literature/topics/figure-ground
