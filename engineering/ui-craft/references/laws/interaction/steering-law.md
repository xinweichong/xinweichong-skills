---
name: Steering law
slug: steering-law
group: interaction
aliases: [tunnel navigation, hover menus, cascading menus, path width]
baseline: false
applies_when:
  - nested hover menus, mega menus, cascading submenus
  - sliders, range selectors, scrubbers, drag handles
  - drag and drop along constrained paths
  - narrow tooltips or popovers that must be moved into
skip_when:
  - click- or tap-based menus with no hover path to follow
tensions:
  - fitts-law: Fitts covers hitting a target; steering covers moving through a tunnel to reach one. Wide tunnels and big targets solve both.
  - progressive-disclosure: hover-revealed submenus are a disclosure pattern that steering makes fragile.
related: [fitts-law, affordances-signifiers, error-prevention-recovery]
---

# Steering law

> Moving a pointer through a tunnel takes time proportional to the tunnel's length divided by its width.

## Intent
When a pointer must stay inside a path, such as moving sideways into a submenu without leaving the parent item, people slow down to avoid falling out. Long, narrow paths are slow and error-prone: one slip and the submenu closes, forcing a restart. The time grows linearly with length over width, which is a much harsher penalty than Fitts's logarithmic one.

Hover menus are the classic victim. A cascading menu where the submenu closes as soon as the pointer crosses an adjacent item makes people trace a precise horizontal line. Sliders with thin tracks and tiny thumbs, and drag interactions in narrow lanes, have the same problem.

## When it matters
- **Mouse-driven desktop navigation** with nested menus.
- **Precision controls**: sliders, timeline scrubbers.
- **Users with motor impairments** or trackpads.

## When it doesn't
Touch interfaces (no hover path) and click-to-open menus.

## Apply
- Prefer click-to-open over hover-to-open for nested menus.
- If hover menus are required, add a delay before closing (300–500ms) and a safe triangle so diagonal movement toward the submenu doesn't close it.
- Keep menu items tall (32px+) and submenus adjacent with no gap.
- Make slider tracks have a tall hit area (24px+) even if the visible track is thin, and allow clicking on the track to jump.
- Avoid more than one level of cascading submenu.
- Offer keyboard and input alternatives for precision controls (numeric input next to a slider).

## Smells
- Hover submenus that close instantly when the pointer leaves the parent row. [code, render]
- Gap between menu and submenu. [render, measure]
- Thin slider tracks with no expanded hit area. [code, measure]
- Mega menus that open on hover and close on slight overshoot. [render]
- Multi-level cascading menus. [render]

## Examples
- Good: a desktop app menu where submenus open on hover with a safe-triangle and close after 400ms.
- Bad: a nav where hovering "Products" reveals a dropdown 8px below the link; moving the pointer down crosses the gap and the menu closes. Fix: no gap, open on click, keep open on focus.

## Sources
- Accot, J., & Zhai, S. (1997). Beyond Fitts' law: models for trajectory-based HCI tasks. CHI '97.
- Ahlström, D. (2005). Modeling and improving selection in cascading pull-down menus using Fitts' law, the steering law and force fields. CHI '05.
