# DESIGN.md: the project's design source of truth

Both ui-craft skills read their defaults from the project, never from a house style. `DESIGN.md` is where the project's design intent lives: who it's for, what it should feel like, which tokens express that, and which laws matter for it. This file says how to find it, how to create it, and how to check it.

## 1. Find the design source

Look in this order and stop at the first that gives a usable answer for each part (brief, direction, tokens). Parts can come from different places.

1. `DESIGN.md` or `design.md` at the repo root, then any `docs/*design*.md` (e.g. `docs/DESIGN-SYSTEM.md`). Also follow any pointer to a design doc from `PRODUCT.md`, `AGENTS.md`, `CLAUDE.md` or the README, and read `.impeccable/` direction files when present.
2. Token and theme sources in code:
   - Tailwind v4 `@theme` blocks and CSS custom properties on `:root` / `.dark` (often `globals.css`, `app.css`, `index.css`)
   - `tailwind.config.*` `theme.extend`
   - `theme.ts` / `tokens.json` / Style Dictionary output, MUI/Chakra/Mantine theme objects
   - shadcn `components.json` plus its CSS variables
   - font imports (`next/font`, `@fontsource/*`, Google Fonts links)
3. The rendered UI and its components, as a last resort: infer the scale actually in use (run `skills/refine-design/scripts/measure.mjs` for counts).

Record where each part came from. When tokens live in code, `DESIGN.md` points to that file and records roles and reasons; it does not copy the values, so there is one source of truth for each value.

## 2. Judge what you found

A found value is a **brand** when someone chose it deliberately and it isn't a slop tell: a real logo colour, a licensed or distinctive typeface, a documented palette. Keep brands. Build around them.

A found value is a **default** when nobody chose it: framework or template defaults (Inter or Geist from a starter, shadcn's stock zinc/slate, Tailwind `indigo-500`), or values that match the tells in `skills/refine-design/references/signs.md` (violet-to-blue gradients, sparkle marks, the too-safe tasteful set). Defaults can be replaced; propose, don't apply.

If `DESIGN.md` itself specifies slop (e.g. "primary: linear-gradient(violet, blue)", "font: Inter" with no reason), the proposal includes a **Suggested DESIGN.md edits** section with the old line, the new line and why.

## 3. The context brief

Six fields. Infer each from the request, README, marketing copy, routes, data models and existing UI. A `PRODUCT.md` (impeccable's product schema: Users, Product Purpose, Operating Context, Brand Commitments) usually answers most fields directly; quote it rather than re-inferring. Mark each field `inferred` or `confirmed`.

- **Product**: what it does and for whom, one plain sentence.
- **Users and expertise**: novice / mixed / expert; any accessibility needs known.
- **Primary jobs**: the main job on each key screen, one line each.
- **Frequency**: one-off, occasional, daily, all-day.
- **Device and context**: desktop / mobile / both; environment (office, on the move, on call at night).
- **Stakes**: what a mistake costs (money, data, safety, nothing much).
- **Constraints**: brand assets, accessibility target (default WCAG 2.2 AA), framework/component library.

## 4. Stop 1: approve the brief and choose the feel

Present the inferred brief and ask the person to confirm or correct it. In the same stop, ask about the feel, **unless a real brand already settles it** (then show the brand-derived character and ask only to confirm).

Offer 3–4 feel options derived from the product, plus free text. Each option is three concrete character words and one line describing what the screen would look like. Use the ask-user tool when you have one; otherwise ask in plain text and stop.

Example shape (derive your own from the product in front of you):

- **Calm, exact, a little warm**: paper-toned neutrals, a humanist sans, one ink-blue accent, generous spacing.
- **Fast, technical, dense**: graphite neutrals, a grotesk with a mono for figures, tight rows, one signal colour.
- **Bright, playful, friendly**: warm off-white, rounded sans, a saturated accent used sparingly, soft 3D moments.
- Something else (describe it)

Banned character words: clean, modern, sleek, minimal, premium. They describe every template and decide nothing.

## 5. Stop 2: propose the taste choices

From the chosen feel and world, propose. Never apply a default silently.

- **Type**: 2–3 pairings from [type.md](type.md), each with a one-line reason tied to the character words. Include the project's current font as an option when it's a brand.
- **Accent**: 2–3 accent options taken from the world (not from trend), each with its hex, a contrast check against the surfaces, and where it will be used.
- **Neutral ramp**: graphite, warm or ink (examples in `skills/refine-design/references/tokens.md`), or a custom tint toward the world. Apps and dashboards stay near-grey.
- **Density**: compact / comfortable / spacious, with the row height and base padding each implies.

Both stops together are the only interruption. Ask both in one go when the person has already given the feel.

## 6. Write DESIGN.md

After stop 2, write or update `DESIGN.md` at the repo root (or where the existing one lives) in this shape:

```markdown
# Design

## Context brief
- Product: …
- Users and expertise: …
- Primary jobs: …
- Frequency: …
- Device and context: …
- Stakes: …
- Constraints: …

## Direction
- Character: three words
- World: the place or material the product belongs to
- Moments: the one or two places that get rich colour and craft
- Signature: one small detail only this product has

## Tokens
Values live in `<path>` (if they exist in code). Roles and reasons:
- Type: families, scale, weights
- Colour: neutral ramp, text roles, accent and where it's used, semantic colours (light and dark)
- Spacing: base and scale; density
- Radius, elevation, motion: scale and rules

## Laws in play
- Baseline: accessibility-pour, visual-hierarchy, cognitive-load, fitts-law, jakobs-law, proximity, similarity, system-status
- Also for this product: <slug>: why (from the brief)

## Decisions
- YYYY-MM-DD: decision and reason
```

When creating it as part of `refine-design` or a manual `design-laws` run, writing it is part of the approved stops. Any later change to an existing `DESIGN.md` goes through the proposal file first.

## 7. When to run this flow

- **Manual `design-laws` or `refine-design` run**: always. Reuse an existing `DESIGN.md` and skip any stop it already answers.
- **`design-laws` auto-triggered during building**: scale to the change.
  - Small edit to an existing screen: use `DESIGN.md` if present, otherwise infer tokens from the code around the change and match them. No stops.
  - New screen, new flow or new project: if no `DESIGN.md` exists, offer once to create one (stops 1 and 2). If declined, infer and continue; don't offer again in the same session.
