---
name: Common fate
slug: common-fate
group: perception
aliases: [grouping by motion, shared movement, coordinated animation]
baseline: false
applies_when:
  - animated transitions, list reordering, drag and drop
  - multi-select and bulk actions
  - entrance animations and staggered reveals
  - hover states that affect several elements together
skip_when:
  - static screens with no motion
  - when reduced motion is requested; communicate grouping by other means
tensions:
  - accessibility-pour: motion must respect prefers-reduced-motion.
  - doherty-threshold: grouping animations must stay short so they don't slow the interface.
related: [similarity, proximity, system-status, accessibility-pour]
---

# Common fate

> Elements that move or change together are seen as one group.

## Intent
Shared motion is a powerful grouping signal: things that start, move and stop together are read as one unit, even if they look different and sit apart. This is why selecting three items and dragging them together feels coherent, and why a card whose image, title and button all lift together on hover reads as one object.

The flip side: staggered, independent motion splits things apart. Generated UIs often animate every element separately with fade-ups and delays, which makes a screen feel restless and breaks apart groups that should be read as one.

## When it matters
- **Direct manipulation**: drag, reorder, multi-select.
- **State changes affecting a group**: filtering a list, collapsing a section.
- **Hover and focus on composite elements** (cards, rows).

## When it doesn't
Static layouts. Do not add motion just to create grouping; use space and regions.

## Apply
- Move a group as one: same duration, easing and timing for all members.
- Selected items share a visible state change (tint, check) and move together when dragged.
- Hover on a card changes the whole card, not just one child.
- Entrance animation: if any, animate the section once as a block, not each child with a stagger.
- Respect `prefers-reduced-motion`: replace motion with instant state change or opacity.

## Smells
- Staggered fade-up of every child element on load. [code, render]
- Hover effect that animates only an inner element of a clickable card. [code]
- Bulk-selected items that show no shared state. [render]
- Animations not wrapped in a reduced-motion query. [code]

## Examples
- Good: in a file manager, selecting four files tints them together and dragging moves them as a stack with a count badge.
- Bad: a landing page where each feature card, icon and line of text fades up with its own delay. Fix: no entrance animation, or one block fade for the section.

## Sources
- Wertheimer, M. (1923). Laws of organization in perceptual forms.
- Material Design, "Motion: choreography": https://m3.material.io/styles/motion/overview
