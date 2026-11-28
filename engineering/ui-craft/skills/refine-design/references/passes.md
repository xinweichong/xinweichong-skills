# The fourteen passes

Run the passes in order, each across the whole screen, before starting the next. Order matters: spacing first because everything reads differently once the rhythm is right; copy before type and layout because the length of a headline decides its size and position; visuals and motion last because they should fit a screen that already works without them; states, accessibility, forms and responsive next because they check the finished design against reality; and the laws pass last, to catch everything the earlier passes did not touch.

Each rule is either **firm** (a slop sign or a law; change it) or a **default** (taste; follow it unless `DESIGN.md` or a real brand says otherwise, and say which you followed). Defaults are marked *default*. Values come from `DESIGN.md` first, then [tokens.md](tokens.md) as an example set.

Passes 10–14 do not restate rules. Each one names the law files to check against. Open them and check the screen against each file's **Smells** and **Apply**; every finding cites the law.

## 1. Spacing
Laws: [proximity](../../../references/laws/perception/proximity.md), [similarity](../../../references/laws/perception/similarity.md), [weber-fechner](../../../references/laws/attention/weber-fechner.md), [continuity](../../../references/laws/perception/continuity.md)

- Every margin, padding, gap and fixed height is on the project's spacing scale (4px base unless DESIGN.md says otherwise). 2px nudges inside small controls and exact-centring odd values are allowed.
- Same thing, same size: rows in a list share one height and gap; sibling cards share one padding.
- Inside a group smaller than between groups, at about 1:2–1:3.
- Things line up: icons in one column, labels on one line, numbers right-aligned.
- Padding follows density: compact panels ~16, cards 20–24, page edges 24–32 (*default*).
- Navigation is the densest part of an app: rows 32–36, gaps 2–4, section label closer to its items than to the section above (*default*). Measure the sidebar after this pass; it breaks most often.
- Replace one-off values (`mt-[13px]`) with scale steps.

## 2. Colour
Laws: [von-restorff](../../../references/laws/attention/von-restorff.md), [figure-ground](../../../references/laws/perception/figure-ground.md), [accessibility-pour](../../../references/laws/access/accessibility-pour.md)

- One neutral ramp, tinted toward the world in the Direction. Background, surfaces, borders and text all come from it.
- Apps and dashboards keep surfaces near-grey; the content carries colour (*default*; landing pages may tint further).
- Three text roles: primary, secondary, muted. Muted ≥ 4.5:1 on its surface (firm).
- One accent in the chrome, used rarely: the primary action, the selection, the one figure that matters.
- The moments from the Direction are the exception: rich colour is fine inside them if each colour means something.
- A real brand colour becomes the accent and leaves the surfaces.
- Text on the accent ≥ 4.5:1; accent used as text on a light surface needs a darker shade.
- Semantic colours carry meaning only and are toned to sit in the palette; never colour alone (add text or icon).
- Remove hue gradients on surfaces, gradient text, coloured glows and shadows, washes and blobs, neon borders (firm).
- Borders are hairlines at 6–10% of the text colour (*default*).
- Dark themes: depth from surface steps and hairlines; light themes: small neutral shadows (*default*).
- A gradient only as a tiny tone shift inside one neutral, never hue to hue.

## 3. Icons
Laws: [similarity](../../../references/laws/perception/similarity.md), [recognition-over-recall](../../../references/laws/memory/recognition-over-recall.md), [continuity](../../../references/laws/perception/continuity.md)

- Every emoji used as an icon or label decoration becomes a line icon from one set: the project's set, else lucide (firm for emoji; set is *default*).
- One size and stroke everywhere (16 or 18, stroke 1.5 *default*).
- Icons take their text role's colour, never their own.
- Fixed icon box width and gap (8 or 10) so labels align.
- Drop icons that add nothing. Keep and label icons that are the only cue for an action.

## 4. Copy
Laws: [mental-models](../../../references/laws/memory/mental-models.md), [scanning-patterns](../../../references/laws/attention/scanning-patterns.md), [recognition-over-recall](../../../references/laws/memory/recognition-over-recall.md)

- Headlines say what the product does for whom, using facts already on the page. Invent nothing.
- The page title names the context (page name, period), not a greeting.
- Short labels; front-load the distinguishing word.
- Changes state what they compare to.
- Buttons name the outcome; one name per thing across the flow.
- No hype words, no `AI-powered` on everything (firm).
- Unverifiable claims: ask; list in Open questions.
- Mock data looks real.
- No exclamation marks in interface text; no trailing periods on labels, headings, buttons (*default*; a brand voice can override).
- Badges only where the product really needs them, as quiet text.

## 5. Type
Laws: [visual-hierarchy](../../../references/laws/attention/visual-hierarchy.md), [weber-fechner](../../../references/laws/attention/weber-fechner.md), [aesthetic-usability](../../../references/laws/emotion/aesthetic-usability.md)

- Families come from DESIGN.md. If they're unchosen defaults or tells (see [type.md](../../../references/type.md)), propose pairings at stop 2; don't swap silently.
- One interface family plus at most one partner.
- 3–5 sizes from a scale with ≥ 1.2 ratio; weights 400 and 500, 600 for rare emphasis (*default*; heavy display weights are fine when the brand is bold).
- Hierarchy from size and colour before weight.
- Sentence case for labels; no wide-tracked uppercase labels (firm when nobody chose them; a design source that specifies them as a signature, e.g. a mono departure-board voice for times and metadata, overrides this — then check only that they stay in their documented role and size).
- No negative tracking below 16px (firm); tight tracking only for display sizes.
- Numbers: `tabular-nums`, one format across the screen.
- Italic for emphasis is discouraged (*default*); real italics for titles and quotations are fine.

## 6. Layout
Laws: [visual-hierarchy](../../../references/laws/attention/visual-hierarchy.md), [scanning-patterns](../../../references/laws/attention/scanning-patterns.md), [hicks-law](../../../references/laws/decision/hicks-law.md), [closure](../../../references/laws/perception/closure.md), [jakobs-law](../../../references/laws/memory/jakobs-law.md)

- Keep sections and their order. Inside a section, alignment and proportions may change.
- Apps keep real app proportions: shell fills the viewport, sidebar 240–280, fluid content capped around 1440–1600 (*default*). Never shrink an app into a narrow centred column.
- Landing heroes: an asymmetric split or text over a large product view beats everything stacked and centred (*default*). A full-bleed scene is one option, not the formula.
- Long headlines align left; centre only one or two short lines.
- One primary action and at most one secondary in a hero.
- Navigation stays conventional and quiet: logo, links, one button; log in as a text link.
- The first screen is composed as a whole and leaks into the next section.
- Mobile: stack in reading order; dense previews get simpler, not zoomed; no text below 11px (firm: 12px for body).

## 7. Details
Laws: [similarity](../../../references/laws/perception/similarity.md), [common-region](../../../references/laws/perception/common-region.md), [visual-hierarchy](../../../references/laws/attention/visual-hierarchy.md), [affordances-signifiers](../../../references/laws/interaction/affordances-signifiers.md)

- Nested radius: inner = outer − padding, minimum 4. Controls 8–10, cards 12–16, panels 14–20 (*default*). Not everything is a pill.
- One level of container; no cards in cards.
- Counts and meta become quiet text; shortcuts become keycaps.
- Charts: muted grid, one accent on what matters, chart type fits the data (trend → line, comparison → bars, share → one stacked bar or ranked list, single goal → progress bar).
- One main chart, clearly the biggest; other data smaller and different in kind.
- Stat cards: label, figure, change with baseline. Decoration only when it is the thing counted.
- Vary sizes to show importance.
- Active state: a surface step, not a gradient with glow. Hover, focus-visible, active and disabled exist for every control.
- Logo: wordmark in the main family plus a flat mark.
- The signature detail appears where it belongs and nowhere else.

## 8. Visuals
Laws: [aesthetic-usability](../../../references/laws/emotion/aesthetic-usability.md), [von-restorff](../../../references/laws/attention/von-restorff.md), [figure-ground](../../../references/laws/perception/figure-ground.md)

- Remove decorative filler (firm).
- Apps rarely need generated images; their moments come from the product (a careful chart, real content, a rendered object built in code).
- A landing hero shows something true: the product, built in code from the project's components with plausible data, or one image from the product's world.
- This skill doesn't generate images. When a slot needs one, propose it: subject sentence, style, composition, palette, aspect ratio and file name, in the proposal's Image prompts section. See [visuals.md](visuals.md).

## 9. Motion
Laws: [common-fate](../../../references/laws/perception/common-fate.md), [doherty-threshold](../../../references/laws/time/doherty-threshold.md), [accessibility-pour](../../../references/laws/access/accessibility-pour.md)

- Remove loops on things that aren't live, `transition-all`, `hover:scale` on cards, bouncy springs, parallax (firm).
- Keep motion that explains: hover as colour/surface change, press as a slight scale down, menus fade and rise a few px, changed numbers tween.
- Transition only colour, background, border, opacity and transform; never layout properties.
- One easing curve and a few durations (*default*: see tokens).
- At most one entrance on load.
- Everything wrapped for `prefers-reduced-motion` (firm).

## 10. States
Check against: [system-status](../../../references/laws/time/system-status.md), [error-prevention-recovery](../../../references/laws/interaction/error-prevention-recovery.md), [doherty-threshold](../../../references/laws/time/doherty-threshold.md), [paradox-active-user](../../../references/laws/complexity/paradox-active-user.md), [postels-law](../../../references/laws/interaction/postels-law.md)

For every component that shows data or performs an action, find or render: loading, empty, sparse (one item), dense (many items), error, disabled, and long-content (long names, long words, translated strings). Missing states are findings with the component's `file:line`. Render them when you can by editing mock data locally, not in the user's code.

## 11. Accessibility
Check against: [accessibility-pour](../../../references/laws/access/accessibility-pour.md), [fitts-law](../../../references/laws/interaction/fitts-law.md), [affordances-signifiers](../../../references/laws/interaction/affordances-signifiers.md)

Use the measure script's contrast, focus, alt, label and target-size results as the evidence base, then read the code for keyboard paths, heading order, accessible names, live regions and colour-only meaning. Every failure of WCAG 2.2 AA is P0.

## 12. Forms and interaction
Check against: [error-prevention-recovery](../../../references/laws/interaction/error-prevention-recovery.md), [postels-law](../../../references/laws/interaction/postels-law.md), [default-effect](../../../references/laws/decision/default-effect.md), [affordances-signifiers](../../../references/laws/interaction/affordances-signifiers.md), [steering-law](../../../references/laws/interaction/steering-law.md)

Check: visible labels tied to inputs; correct `type`, `inputmode` and `autocomplete`; paste never blocked; inline errors on blur that say how to fix; focus to first error on submit; input kept after failure; loading buttons keep their label and block double-submit; real `<a>` for navigation and `<button>` for actions; confirm or undo for destructive actions; hover menus usable without precise steering.

## 13. Responsive and theme
Check against: [accessibility-pour](../../../references/laws/access/accessibility-pour.md), [fitts-law](../../../references/laws/interaction/fitts-law.md), [jakobs-law](../../../references/laws/memory/jakobs-law.md), [closure](../../../references/laws/perception/closure.md)

Render at 375, 768, 1280 and 1920 in light and dark (if the app has both). Check: no horizontal scroll; touch targets ≥ 44 on mobile; inputs ≥ 16px font on mobile (avoids iOS zoom); safe-area insets on fixed bars; nav collapses into one menu button; dark mode has `color-scheme`, readable contrast and no white flashes; nothing important hidden only at some widths.

## 14. Laws
Check against: every law in [INDEX.md](../../../references/laws/INDEX.md)

Passes 1–13 cover about 25 laws through the craft, state and accessibility lenses. This pass covers the rest, and the usability questions the earlier passes never ask (is there one primary action? are choices overloaded? does the flow show progress? is the vocabulary the user's?).

1. Give every law in the index a verdict against the context brief: *baseline*, *relevant* (with the brief detail that makes it relevant) or *not relevant* (with the reason). No law is left without a verdict.
2. For each baseline and relevant law whose Smells were not already walked in passes 1–13, open its file and check the screen against every Smell, with evidence.
3. Where two laws pull against each other, decide with the file's `tensions` and say which won.
4. Check the acceptance list of any plan in `docs/ui-craft/plans/` that covers this screen; each failed check is a finding.

The verdicts go into the proposal as the law table (see the proposal format), so the coverage is visible.

## Checklist before writing the proposal

- [ ] Direction written and every pass follows it
- [ ] Every finding has evidence (`file:line`, measured value or screenshot region) and an exact new value
- [ ] Each finding names its law; signs from signs.md named
- [ ] Every law in the index has a verdict in the law table
- [ ] Defaults followed or overridden are stated, with the DESIGN.md line that decided it
- [ ] What already works is listed
- [ ] Measure script re-run mentally against the proposed values: contrast, distinct counts, arbitrary values
- [ ] Swap test: with another product's name, would the proposed screen still fit? If yes, push the direction harder
- [ ] Sibling products: if the owner has other products (ask, or look for sibling repos and links to them), check the swap test against those too, and that each product's name is written as its own brand commits (case, spacing)
- [ ] Findings that rest on invented fixture data were checked against what the server can actually return (view builders, types, tests); impossible states are dropped, not reported

---

Passes 1–9 adapted from unslop by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0, with taste rules demoted to defaults. Passes 10–13 are ui-craft additions.
