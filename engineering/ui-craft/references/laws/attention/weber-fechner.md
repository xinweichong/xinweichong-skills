---
name: Weber–Fechner law
slug: weber-fechner
group: attention
aliases: [just-noticeable difference, JND, perceptual steps, modular scale]
baseline: false
applies_when:
  - choosing a spacing scale, type scale, radius scale or colour ramp
  - distinguishing states (hover, selected, disabled) by small visual changes
  - data visualisation encoding values by size or lightness
skip_when:
  - nothing to scale; a screen already built on a well-formed design system scale
tensions:
  - similarity: steps must be different enough to read as different, but not so many that consistency breaks.
  - visual-hierarchy: too many close steps flatten hierarchy.
related: [visual-hierarchy, proximity, similarity, accessibility-pour]
---

# Weber–Fechner law

> The smallest change people notice is proportional to the size of what's changing; perceived differences follow ratios, not fixed amounts.

## Intent
Perception is relative. A 2px difference between 10px and 12px is obvious; between 40px and 42px, invisible. People notice a change only when it crosses a proportional threshold (the just-noticeable difference). That's why good spacing and type scales grow geometrically (4, 8, 12, 16, 24, 32, 48…; or a 1.2–1.333 type ratio) instead of by fixed increments.

Generated UIs often break this with near-identical values: 14, 15 and 16px text side by side; gaps of 12, 14 and 16; five greys a few percent apart. People sense that something is slightly off but can't see an intended difference, so they perceive mess rather than structure. Either two things are the same (use one value) or they're different (make the difference noticeable).

## When it matters
- **Design tokens**: spacing, type, radius and colour scales.
- **State changes**: hover, active and selected must be noticeably different from rest.
- **Charts**: lightness and size encodings must be spaced so people can tell levels apart.

## When it doesn't
When a solid token scale already exists and is followed.

## Apply
- Spacing on a 4px base with steps that roughly double at the low end and grow ~1.5× higher up: 4, 8, 12, 16, 24, 32, 48, 64.
- Type scale with a ratio ≥ 1.2 between adjacent steps; avoid sizes within 1–2px of each other in the same view.
- Neutral ramp with visibly different steps; text roles separated clearly (primary, secondary, muted).
- Hover/selected states change lightness or background by a perceptible step (≥ 4–6% L in OKLCH) plus another cue for selected.
- Sequential colour scales in charts spaced evenly in perceptual lightness (OKLCH or CIELAB), not in hex.

## Smells
- Font sizes within 1px of each other on the same screen (13/14, 15/16). [measure]
- Many arbitrary spacing values (13, 14, 15, 18, 22) instead of a scale. [code, measure]
- More than ~8 distinct grey values. [measure]
- Hover states so subtle they're invisible. [render]
- Chart colour steps too close to distinguish. [render]

## Examples
- Good: a type scale of 12 / 14 / 16 / 20 / 24 / 32, with no two adjacent sizes used for adjacent levels of the hierarchy.
- Bad: a card using 15px title, 14px body and 13px meta, all in similar greys. It reads as one blob of text. Fix: 16px/500 title, 14px secondary body, 12px muted meta.

## Sources
- Fechner, G. T. (1860). Elemente der Psychophysik.
- Bringhurst, R. (2004). The Elements of Typographic Style. (Modular scales.)
- Björn Ottosson (2020). A perceptual color space for image processing (OKLab): https://bottosson.github.io/posts/oklab/
