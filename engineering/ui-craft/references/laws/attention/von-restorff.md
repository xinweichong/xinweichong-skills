---
name: Von Restorff effect
slug: von-restorff
group: attention
aliases: [isolation effect, emphasis, standout, one accent, primary action highlight]
baseline: false
applies_when:
  - a screen has one action, figure or message that matters most
  - pricing tables with a recommended plan
  - alerts, warnings, new or changed items that must be noticed
  - choosing where the accent colour goes
skip_when:
  - nothing on the screen is genuinely more important; forcing a standout misleads
tensions:
  - similarity: the effect only works against a uniform background of similar items. More than one or two standouts and none stand out.
  - selective-attention: things styled like ads (bright boxes, badges) get ignored even when they stand out.
  - accessibility-pour: never rely on colour alone to make the important thing different.
related: [visual-hierarchy, similarity, selective-attention, figure-ground]
---

# Von Restorff effect

> When several similar things are present, the one that differs is the one noticed and remembered.

## Intent
Attention is drawn to difference. In a field of similar items, the odd one out is noticed first and recalled later. This is the mechanism behind every primary button, every highlighted plan and every unread badge, and it only has one budget: the more things are made different, the less different each one is.

The most common way generated UIs break this is spending emphasis everywhere: every card has its own accent colour, every heading a gradient, every stat a glowing icon, badges sprinkled across the nav. When everything shouts, nothing is heard, and people fall back to reading everything, slowly.

Used well, it is a precise tool: decide the one thing a person should notice on this screen, keep everything around it calm and consistent, and make that one thing differ on one or two channels (colour, size, weight, shape, space around it).

## When it matters
- **Conversion and primary actions**: the main CTA must be the obvious next step.
- **Warnings and errors**: critical status has to break through habituation.
- **Dense dashboards**: the one number that matters.

## When it doesn't
Reference pages and documents where everything is equally relevant; force no standout there.

## Apply
- Decide the single most important element per screen (or per region) before styling.
- Give it the accent; keep everything else neutral. One accent-filled button per view.
- Differ on more than colour: size, weight or surrounding space too (colour-blind users, greyscale).
- Keep the rest similar so the contrast works ([similarity](../perception/similarity.md)).
- Use motion only for things that just changed, once, and never loop it.
- Ration badges: "New" only on what's actually new to this user, removed after first view.

## Smells
- More than one accent-filled primary button in the same view. [render]
- Each card or stat with its own accent colour or coloured icon tile. [code, render]
- Gradient text, glow or pulse on several elements. [code, render]
- Badges ("New", "Pro", "Beta", "🔥") on many items at once. [render]
- Important warning styled the same as surrounding info text. [render]
- Standout carried by colour alone. [render]

## Examples
- Good: a pricing table with three neutral tiers; the recommended tier has an accent border, a filled button and a quiet "Most teams pick this" label.
- Bad: a dashboard where all six KPI cards use different gradient icons and two have "Hot" badges. Nothing reads first. Fix: neutral cards, accent on the figure the user is responsible for.

## Sources
- von Restorff, H. (1933). Über die Wirkung von Bereichsbildungen im Spurenfeld. Psychologische Forschung 18.
- Laws of UX, "Von Restorff Effect": https://lawsofux.com/von-restorff-effect/
