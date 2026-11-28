# Example token sets

**These are examples, not defaults.** Values come from `DESIGN.md` and the project's own tokens first. Use these only to fill gaps, to show what a coherent set looks like, or as a starting point at stop 2. When the project has a good system, keep its values and fix only how they are used.

## Spacing scale

4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128

- Inside a control: 4–12
- Between related items (rows in a list): 2–8
- Between groups (label and its list, two cards): 12–24
- Between sections: 32–64; landing sections 80–128
- Row heights: 32 compact, 36 default, 40–44 touch
- Hero: 96–128 from nav to headline on desktop, 48–64 on mobile

## App layout

- Sidebar 240–280, content fluid with page padding 24–32, capped around 1440–1600.
- Top bar or page header 56–64.
- Nav rows 32–36, gap 2–4, section labels 24 above and 8 below.
- Main chart at least two thirds of the content width, 280–360 tall; a second data block beside it is a list or table.

## Neutral ramps

Apps and dashboards stay near-grey. Landing pages can pick the ramp whose tint matches the world: warm for paper, wood, food, craft; ink for night, sky, water, technical. Tint your own the same way, keeping saturation very low.

### Dark

| Role | Graphite | Warm | Ink |
| --- | --- | --- | --- |
| Deepest surface (sidebar) | #0f0f10 | #12110f | #07080d |
| Page background | #141415 | #161513 | #0b0d14 |
| Card | #19191b | #1c1a18 | #11141c |
| Raised (active row, input) | #232325 | #262421 | #1a1e28 |
| Hairline | primary text at 8% | primary text at 8% | primary text at 8% |
| Primary text | #ededed | #efe9de | #eef0f5 |
| Secondary text | #a1a1a6 | #aaa398 | #a3a9b8 |
| Muted text and icons | #85858b | #8a847a | #7a8296 |

### Light

| Role | Graphite | Warm | Ink |
| --- | --- | --- | --- |
| Page background | #fafafa | #f7f4ee | #f5f7fa |
| Card | #ffffff | #fdfbf7 | #ffffff |
| Raised (active row, input) | #f4f4f5 | #efe9df | #eceff4 |
| Hairline | primary text at 8% | primary text at 8% | primary text at 8% |
| Primary text | #171717 | #1f1b16 | #111827 |
| Secondary text | #525252 | #5e554a | #4b5565 |
| Muted text and icons | #737373 | #7b7266 | #6b7487 |

Muted text must reach **4.5:1** on the surface it sits on; verify with the measure script and darken (light) or lighten (dark) when it doesn't. Note that a near-black page plus warm ramp plus serif headline is itself on the too-safe list in signs.md; choose the ramp from the world, not for its own sake.

Semantic colours: positive #4cc38a on dark, #16a34a on light; negative #e5484d on dark, #dc2626 on light. Check contrast where they carry text.

## Accent

- Keep a real brand colour. A hue-to-hue gradient is not a brand colour unless the owner says so.
- Without one, take it from the world: warm worlds suit amber, coral, ember; cool worlds cobalt, teal, clear sky blue; natural worlds moss or sage. Avoid the violet-to-blue family unless the brand really is purple.
- Text on the accent ≥ 4.5:1.
- The accent covers a few percent of the screen.

## Buttons

- Hero buttons 44–48 tall, nav buttons 32–36, side padding 16–20.
- Primary: the accent, or on dark themes an off-white from the ramp with dark text; on light, the primary text colour as fill with white text.
- Secondary: raised surface, hairline, primary text.

## Type scale

| Use | Size | Line height | Weight |
| --- | --- | --- | --- |
| Small labels, meta, counts | 12 | 16 | 400 |
| Secondary text, captions | 13–14 | 20 | 400 |
| Body, nav items | 14–16 | 20–24 | 400–500 |
| Card figures | 28–32 | 1 | 500, tabular |
| Page title | 28–36 | 1.15 | 400–600 |
| Hero headline | 56–72 desktop, 36–44 mobile | 1.02–1.1 | 400–600 |

Letter spacing 0 under 16px; display text from 40px can go to −0.02em, from 56px to −0.03em. Families: see [type.md](../../../references/type.md).

## Radius

| Element | Radius |
| --- | --- |
| Keycap, tag, small button | 4–6 |
| Row, input, button | 8–10 |
| Card | 12–16 |
| Panel or window | 14–20 |

Nested radius: inner = outer − padding, never below 4.

## Icons

lucide (or the project's set), 16 or 18px, stroke 1.5, secondary or muted text colour, 8–10px gap to the label.

## Depth

- Dark: surface steps plus a hairline; an active row may carry `inset 0 1px 0 rgba(255,255,255,0.12)`.
- Light: `0 1px 2px rgba(0,0,0,0.05)` small, `0 8px 24px rgba(0,0,0,0.06)` floating.

## Motion

One easing curve, e.g. `cubic-bezier(0.22, 1, 0.36, 1)`.

| Use | Duration |
| --- | --- |
| Hover, press, toggles | 120–180ms |
| Menus, popovers, tooltips | 160–220ms |
| Entrances, sheets, layout changes | 240–400ms |

Rise on enter 6–12px; press scale 0.97–0.98. Transition colour, background, border, opacity and transform only.

---

Adapted from unslop by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0. Reframed as examples; font recommendations moved to the plugin's type.md.
