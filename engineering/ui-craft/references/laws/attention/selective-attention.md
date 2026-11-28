---
name: Selective attention and banner blindness
slug: selective-attention
group: attention
aliases: [banner blindness, inattentional blindness, ad blindness, attention filtering]
baseline: false
applies_when:
  - announcements, promos, onboarding tips, upgrade prompts
  - important messages placed in banners, sidebars or boxed callouts
  - pages with ads or ad-like elements
  - deciding how to surface critical system messages
skip_when:
  - nothing on the page needs to be noticed outside the main task flow
tensions:
  - von-restorff: making something stand out with ad-like styling (bright box, badge, animation) triggers banner blindness instead.
  - peak-end: interruptions to force attention damage the experience.
related: [von-restorff, scanning-patterns, visual-hierarchy, system-status]
---

# Selective attention and banner blindness

> People focus on what serves their current goal and filter out the rest, especially anything that looks like an ad.

## Intent
Attention is a filter. Someone on a task tunes out whatever doesn't look relevant, and they learn fast what to tune out. Anything that resembles advertising (boxed banners at the top or right, bright colours, stock imagery, promotional copy, animation) gets skipped, even when it contains the information they need. This is banner blindness, and it is learned behaviour, not inattention.

The design consequence is counter-intuitive: to make something noticed, put it **in the path of the task** and style it like content, not like a promotion. A message inline next to the relevant field is read; a coloured banner at the top of the page is ignored.

## When it matters
- **System messages** people must act on: billing issues, required verification, data loss risk.
- **Products with lots of in-app promotion**, which trains people to ignore banners.
- **Onboarding tips and feature announcements.**

## When it doesn't
Content pages where the reader is not on a task.

## Apply
- Put critical information where the task happens: next to the field, in the row, at the action.
- Style important messages like content (plain text, an icon, semantic colour at low saturation), not like ads.
- Avoid placing must-read content in the top banner slot or right rail.
- Limit promotional surfaces; every promo trains blindness that later hides real warnings.
- Use the right channel: blocking dialog only for decisions that must be made now; inline for everything else.

## Smells
- Important notices in a dismissible full-width banner that looks like a promo. [render]
- Right-rail boxes with gradients or illustrations for essential info. [render]
- Multiple stacked banners at the top of the app. [render]
- Animated or flashing promotional elements. [code, render]
- Upgrade prompts styled identically to system warnings. [render]

## Examples
- Good: an expired payment method flagged inline on the billing row with a "Update card" link, plus a quiet dot on the Billing nav item.
- Bad: a gradient banner "🚀 Action required!" across the top of every page. People learn to scroll past it within a day. Fix: inline status at the point of need and a one-time dialog only if service will stop.

## Sources
- Benway, J. P., & Lane, D. M. (1998). Banner blindness: web searchers often miss "obvious" links. Internetworking.
- Nielsen Norman Group, "Banner Blindness Revisited": https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/
- Simons, D. J., & Chabris, C. F. (1999). Gorillas in our midst. Perception 28.
