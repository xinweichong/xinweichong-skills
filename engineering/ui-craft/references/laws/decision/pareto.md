---
name: Pareto principle
slug: pareto
group: decision
aliases: [80/20 rule, vital few, prioritisation, most-used features]
baseline: false
applies_when:
  - deciding what goes on the first screen, in the toolbar, in the main nav
  - prioritising design effort and polish across a product
  - pruning features or settings
skip_when:
  - safety- or compliance-critical features that are rarely used but must be findable and correct
tensions:
  - occams-razor: Pareto says what to emphasise; Occam says what to remove.
  - progressive-disclosure: the 80% goes behind disclosure, not away.
  - accessibility-pour: "few users need this" is never a reason to skip accessibility.
related: [progressive-disclosure, hicks-law, occams-razor, serial-position]
---

# Pareto principle

> Roughly 80% of effects come from 20% of causes: most people use a few features most of the time.

## Intent
Usage is lopsided. A small fraction of features, screens and flows account for most of what people do. Treating everything as equally important spreads design attention thin and buries the vital few among the trivial many.

The principle is a tool for allocating prominence and effort: find the small set of tasks most people do most often, make them fast, obvious and polished, and move the long tail out of the way (but within reach). It's a heuristic, not a law of nature; the exact ratio doesn't matter, the skew does.

## When it matters
- **Main screens and navigation**: prominence for the vital few.
- **Design and QA effort**: polish the paths most people walk.
- **Feature pruning**: rarely used features that add clutter for everyone.

## When it doesn't
Rare but critical tasks (account recovery, data export, deleting an account, emergency actions) must still be findable and solid even if few use them.

## Apply
- Identify the top 3–5 tasks for this screen from the context brief (or analytics when available).
- Give those tasks the prime positions, the largest targets and keyboard shortcuts.
- Move the long tail into menus, settings or "More" with clear labels.
- Spend polish (states, motion, copy) on the top flows first.
- When proposing removals, back them with usage evidence or say the evidence is missing.

## Smells
- Rarely used actions given the same prominence as core ones. [render]
- Main nav listing every feature as a top-level item. [render]
- Edge-case settings on the main screen of a frequent flow. [render]
- Core flows lacking states (loading, empty, error) while secondary screens are polished. [render]

## Examples
- Good: an email client where Compose, Search, Reply and Archive are one click or key away and filters live in settings.
- Bad: a project tool with 12 equally prominent toolbar buttons, of which people use two. Fix: two visible, the rest in an overflow menu with search.

## Sources
- Juran, J. M. (1951). Quality Control Handbook. (Vital few, trivial many.)
- Laws of UX, "Pareto Principle": https://lawsofux.com/pareto-principle/
