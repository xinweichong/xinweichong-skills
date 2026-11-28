---
name: Visual hierarchy
slug: visual-hierarchy
group: attention
aliases: [hierarchy, reading order, emphasis levels, type scale, information priority]
baseline: true
applies_when:
  - every screen
  - especially landing pages, dashboards, detail pages and any screen with a clear primary task
skip_when:
  - never skipped
tensions:
  - von-restorff: hierarchy is graded emphasis; Von Restorff is the single peak. Build the grades first, then place one peak.
  - aesthetic-usability: styling for beauty can flatten or invert the intended order.
related: [von-restorff, scanning-patterns, weber-fechner, figure-ground, cognitive-load]
---

# Visual hierarchy

> Size, weight, colour, contrast and position tell people what to look at first, second and third.

## Intent
People don't read screens; they scan for an entry point, then decide where to go next. Visual hierarchy is the sequence of entry points the design offers. A clear hierarchy answers "what is this, what matters, what do I do" in a few fixations. A flat or confused one makes every element compete, and people either read everything or leave.

Hierarchy comes from a small number of levers: size, weight, colour/contrast, position and space. It works when the levers agree and the steps between levels are clearly different. It breaks when the most important thing is not the most prominent, when many things are styled at the same level, or when steps are so close the eye can't rank them ([weber-fechner](weber-fechner.md)).

A useful test: squint at the screen, or blur a screenshot. What stands out first should be what the person most needs first.

## When it matters
- **First visits and landing pages**: seconds to orient.
- **Dashboards**: a dozen numbers must be ranked.
- **Detail pages**: title, key facts, primary action, then details.

## When it doesn't
Always matters. Only the number of levels changes (two on a dialog, four or five on a dense page).

## Apply
- Rank content by the primary job from the context brief before choosing sizes.
- Use 3–5 type sizes from a scale with ratio ≥ 1.2 between adjacent steps; the page title clearly larger than section heads.
- Carry hierarchy mostly with size and colour (primary / secondary / muted text), and use weight sparingly (400 and 500, 600 at most).
- One primary action per view; secondary actions visually quieter (outline or text).
- Place the most important content where scanning starts: top-left in LTR, or top-centre for short centred heroes.
- Muted text still meets 4.5:1 contrast.
- Blur test: export or screenshot, blur, check the order of what remains visible.

## Smells
- Heading and body sizes less than 1.2× apart. [measure]
- More than 6 distinct font sizes or 3 weights on a screen. [measure]
- Several elements competing at the top level (two big headlines, two filled CTAs). [render]
- Primary action quieter than a secondary or decorative element. [render]
- All-caps tracked labels louder than the content they label. [render]
- Important data in muted text while labels are in primary text. [render]

## Examples
- Good: an invoice page with the amount due as the largest figure, status beside it, the Pay button the only filled button, line items in regular body text below.
- Bad: a dashboard header where the greeting "Welcome back! 👋" is the biggest text and the key metrics sit in small grey cards. Fix: page title names the period; the key metric becomes the largest figure.

## Sources
- Lidwell, W., Holden, K., & Butler, J. (2010). Universal Principles of Design. Rockport.
- Nielsen Norman Group, "Visual Hierarchy in UX": https://www.nngroup.com/articles/visual-hierarchy-ux-definition/
