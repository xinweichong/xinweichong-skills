---
name: Fitts's law
slug: fitts-law
group: interaction
aliases: [target size, hit area, tap target, click target]
baseline: true
applies_when:
  - any clickable or tappable element
  - touch interfaces, mobile layouts, kiosks
  - frequent or time-critical actions (primary CTA, toolbar actions, send, next)
  - users with motor impairments, tremor, or on the move
skip_when:
  - never skipped for minimum target size; the size-scaling rules matter less for rarely used, low-stakes controls
tensions:
  - cognitive-load: big targets everywhere consume space and flatten hierarchy. Size scales with frequency and importance, not uniformly.
  - error-prevention-recovery: making destructive actions easy to hit makes them easy to hit by mistake. Keep them reachable but distant from frequent targets, or behind confirm/undo.
  - von-restorff: the biggest target also reads as the most important; make sure the largest target is the action you actually want taken.
related: [steering-law, affordances-signifiers, accessibility-pour, error-prevention-recovery]
---

# Fitts's law

> The time to hit a target grows with the distance to it and shrinks with its size.

## Intent
Pointing is a motor act with a speed–accuracy trade-off. A person moving a cursor or finger toward a target makes a fast ballistic movement and then slow corrective ones; small or far targets need more corrections. Movement time is roughly `a + b · log2(1 + D/W)`: doubling the size of a target buys about as much as halving its distance.

What this means for a person: tiny targets are slow and, worse, error-prone. A missed tap on mobile often lands on a neighbouring control and does the wrong thing. Under stress, fatigue, a moving bus, a tremor, or a thumb instead of a finger, the effective accuracy drops and small targets become unusable. Accessibility guidance encodes the floor (WCAG 2.2 AA asks for at least 24×24 CSS px), but the law is about speed for everyone, not only a compliance minimum.

Two corollaries matter on screens. Edges and corners are effectively infinite in size for a mouse because the cursor stops there, which is why OS menus live on edges. And the target is the **hit area**, not the visible glyph: an 16px icon can have a 40px hit area.

## When it matters
- **Touch**: highest stakes. Fingers are imprecise (contact patch around 10 mm) and occlude the target. Use 44px or larger for primary touch targets.
- **High-frequency actions** in expert tools: every saved millisecond compounds. Put them near where the pointer already is and make them large or keyboard-accessible.
- **Older users or motor impairments**: size and spacing between targets matter more than anything else on the screen.
- **High-stakes destructive actions**: invert the law deliberately, make them smaller and farther from the frequent path.

## When it doesn't
Keyboard-first and power-user flows where pointing is not the input; there the equivalent is keystroke count and shortcut discoverability. Rarely used controls in low-stakes places can sit at the minimum size, they only need to meet the floor.

## Apply
- Minimum hit area 24×24 CSS px for any pointer target (WCAG 2.5.8). Primary touch targets 44×44 or more. Inline text links are exempt from size but need line-height that keeps them separable.
- Grow the hit area without growing the visual: padding on the button, `::before` overlays, or a full-row click target for list items.
- At least 8px between adjacent small targets so a miss lands on nothing rather than on the neighbour.
- Place the primary action where the pointer or thumb ends the previous step: under the last form field, in the bottom area on mobile, at the end of the reading path.
- Make whole cards and rows clickable when the row has one obvious destination, instead of a small "View" link inside it.
- Put destructive actions out of the frequent path: separated, smaller, or in an overflow menu, plus confirm or undo.
- Use screen edges for persistent navigation on desktop and the bottom of the screen for primary navigation on mobile.

## Smells
- Icon buttons rendered at 16–20px with no padding making up the hit area. [code, measure]
- Interactive elements with computed size under 24×24 px. [measure]
- Adjacent icon actions closer than 8px, especially Edit next to Delete. [render, measure]
- A list row where only a small text link is clickable while the row looks like a card. [code, render]
- Primary CTA placed far from where the task ends (top-right Save on a long form with no sticky or bottom action). [render]
- Close buttons on modals as tiny "×" glyphs in the corner with no padding. [code, render]

## Examples
- Good: a mobile checkout with a full-width 48px "Pay" button pinned to the bottom, within reach of the thumb that just filled the last field.
- Bad: a table with 16px pencil and trash icons 4px apart at the end of each row. People hit Delete when aiming for Edit. Fix: 32px hit areas, 8px gap, Delete moved into a row overflow menu with undo.

## Sources
- Fitts, P. M. (1954). The information capacity of the human motor system in controlling the amplitude of movement. Journal of Experimental Psychology 47(6).
- MacKenzie, I. S. (1992). Fitts' law as a research and design tool in human-computer interaction. Human-Computer Interaction 7(1).
- W3C, WCAG 2.2 SC 2.5.8 Target Size (Minimum): https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum
- Laws of UX, "Fitts's Law": https://lawsofux.com/fittss-law/
