# DESIGN.md: the project's design source of truth

ui-craft reads a project's design intent from the project, never from a house style. `DESIGN.md` holds it: who the product is for, what it should feel like, which tokens express that, which laws matter, and which deliberate choices look like slop but aren't. `/ui-craft:init` creates it; `ui-plan`, `refine-design` and the slop guard read it.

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

Record where each part came from. When tokens live in code, `DESIGN.md` points to that file and records roles and reasons; it does not copy the values, so each value has one source of truth. When the design source is another file (e.g. `docs/DESIGN-SYSTEM.md`), `DESIGN.md` can be a short file that points to it and adds only the brief, the laws in play and the allow list.

## 2. Judge what you found

A found value is a **brand** when someone chose it deliberately and it isn't a slop tell: a real logo colour, a licensed or distinctive typeface, a documented palette, a documented signature (a mono departures-board voice, a brand gradient on one named component). Keep brands. Build around them, and list any that match a slop check in the allow list (§6).

A found value is a **default** when nobody chose it: framework or template defaults (Inter or Geist from a starter, shadcn's stock zinc/slate, Tailwind `indigo-500`), or values that match the tells in `skills/refine-design/references/signs.md` (violet-to-blue gradients, sparkle marks, the too-safe tasteful set). Defaults can be replaced; propose, don't apply.

If `DESIGN.md` itself specifies slop (e.g. "primary: linear-gradient(violet, blue)", "font: Inter" with no reason), propose the edit: old line, new line, why.

## 3. The context brief

Seven fields. Infer each from the request, README, marketing copy, routes, data models and existing UI. A `PRODUCT.md` (impeccable's product schema: Users, Product Purpose, Operating Context, Brand Commitments) usually answers most fields directly; quote it rather than re-inferring. Mark each field `inferred` or `confirmed`.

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

From the chosen feel and world, propose. Never apply a default silently. Skip any part a real brand already settles.

- **Type**: 2–3 pairings from [type.md](type.md), each with a one-line reason tied to the character words. Include the project's current font as an option when it's a brand.
- **Accent**: 2–3 accent options taken from the world (not from trend), each with its hex, a contrast check against the surfaces, and where it will be used.
- **Neutral ramp**: graphite, warm or ink (examples in `skills/refine-design/references/tokens.md`), or a custom tint toward the world. Apps and dashboards stay near-grey.
- **Density**: compact / comfortable / spacious, with the row height and base padding each implies.

## 6. DESIGN.md shape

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

## ui-craft allow
Deliberate choices that match a slop check. One per line: `- <check> [in <path fragment>]: why`.
- hue-gradient in SpectrumCard: the brand spectrum, once per screen
- uppercase-tracked: Fragment Mono labels are the departures-board voice

## Decisions
- YYYY-MM-DD: decision and reason
```

Check names for the allow list are the measure script's ids: `hue-gradient`, `gradient-text`, `glow`, `blur-blob`, `glass`, `transition-all`, `loop-animation`, `hover-scale`, `outline-none`, `uppercase-tracked`, `heavy-weight`, `small-tight-tracking`, `side-tab`, `div-onclick`, `img-no-alt`, `emoji`, `exclamation`, `hype`, `fake-data`, `off-grid`. An entry without `in` allows the check everywhere; keep that for true brand voices. An entry without a reason is ignored by the slop guard.

## 7. The instructions block

`init` writes this block into the project's agent instructions so every agent sees the rules on every turn, with no skill trigger needed. The markers let `init` update it in place and switch on the slop guard hook.

```markdown
<!-- ui-craft:start -->
## UI work (ui-craft)
- Follow DESIGN.md: its tokens, components and direction. Values not in it come from the surrounding code, never from a template.
- Every UI change keeps the baseline laws: accessibility (WCAG 2.2 AA), visual hierarchy, proximity, similarity, Fitts (targets ≥ 24px, 44px on touch), Jakob (conventions), cognitive load, system status (loading, empty, error states).
- New screen, flow or feature: plan it with `/ui-craft:ui-plan` before building.
- Before calling UI work done: `/ui-craft:refine-design quick` on what changed.
- A slop guard checks changed UI lines when you stop; fix what it reports or add a reasoned entry to DESIGN.md's `ui-craft allow`.
<!-- ui-craft:end -->
```

Where it goes: `CLAUDE.md` if it's the only instructions file; `AGENTS.md` if both exist and `CLAUDE.md` points to it; otherwise ask which to use (creating `CLAUDE.md` if neither exists and the person agrees).

## 8. When DESIGN.md is missing

`ui-plan` and `refine-design` never run the stops themselves. Without `DESIGN.md` they say once that `/ui-craft:init` sets the project up, then continue with values inferred by §1–3, marked as inferred in their output. Small edits made outside any skill follow the code around them.

## 9. Auditing DESIGN.md

DESIGN.md decides what counts as slop, so `refine-design` checks it before trusting it. Every item below gets a verdict; problems become findings in the proposal's **Suggested DESIGN.md edits** section, with severity and evidence like any other finding, applied only on confirmation.

1. **Slop in the spec.** Compare DESIGN.md's own values with `skills/refine-design/references/signs.md` and the overused list in [type.md](type.md). A rule that specifies a tell ("primary: violet-to-blue gradient", "font: Inter" with no reason) is flagged where it is written, not only where it is used.
2. **Allow list.** Run `measure.mjs <ui source dirs> --allow-report`. Each entry needs a reason, a scope (`in <path fragment>`) unless it is a true brand voice, and live matches in the code; unexplained, over-broad and stale entries are findings. List entries added since the last audit (`git log -p -- DESIGN.md`) for the person to confirm, since the slop guard tells agents they may add them.
3. **Drift.** Compare documented tokens with the real ones (CSS variables, `@theme`, theme objects): values that differ, tokens documented but missing, tokens used but undocumented. Treat every contrast claim as a check: run `measure.mjs contrast <fg> <bg>` on each documented text/surface pair in each theme.
4. **Brief and laws.** If the product has moved on (new screens or users in `PRODUCT.md`, routes the brief doesn't mention), flag the brief, Direction or laws in play as stale and suggest re-running `/ui-craft:init`.
5. **Gaps.** Decisions the code keeps making that DESIGN.md doesn't cover (a light-mode text variant, a switch style, an empty-state pattern) become proposed rules, so the next agent follows them instead of improvising.

Without a DESIGN.md, run step 3 against whatever design source was found and note the rest as not applicable.
