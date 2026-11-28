---
name: Accessibility (POUR / WCAG 2.2)
slug: accessibility-pour
group: access
aliases: [a11y, WCAG, POUR, inclusive design, contrast, keyboard, screen reader, reduced motion]
baseline: true
applies_when:
  - every screen, every component
skip_when:
  - never skipped
tensions:
  - aesthetic-usability: low-contrast "elegant" text and removed focus rings are the most common aesthetic-driven failures.
  - occams-razor: removing visible labels to simplify breaks accessible names and recognition.
  - common-fate: motion-based grouping needs a reduced-motion fallback.
related: [fitts-law, affordances-signifiers, system-status, error-prevention-recovery, figure-ground, jakobs-law]
---

# Accessibility (POUR / WCAG 2.2)

> Content must be Perceivable, Operable, Understandable and Robust for everyone, including people using assistive technology.

## Intent
Around one in six people live with a significant disability, and everyone is temporarily or situationally impaired at times: bright sunlight, a broken arm, a noisy train, ageing eyes. Accessibility is usability for the full range of people and situations, and in many jurisdictions it's a legal requirement.

WCAG organises it under four principles. **Perceivable**: people can see or hear the content (contrast, text alternatives, captions, not relying on colour alone). **Operable**: people can use it with any input (keyboard, switch, voice, touch; target sizes; no traps; enough time). **Understandable**: language, behaviour and errors are clear and predictable. **Robust**: it works with assistive technologies, which mostly means semantic HTML and correct ARIA.

This file is the shared source for the accessibility checks in ui-plan and refine-design. It lists the WCAG 2.2 AA criteria most often broken in frontend code, phrased as checks.

## When it matters
Always. Stakes rise for public services, health, finance, education and anything with a legal accessibility obligation.

## When it doesn't
Never optional. The only question is effort beyond AA.

## Apply
**Perceivable**
- Text contrast ≥ 4.5:1 (≥ 3:1 for text ≥ 24px or ≥ 18.66px bold) — SC 1.4.3.
- Non-text contrast ≥ 3:1 for UI component boundaries, focus indicators, icons that carry meaning, chart elements — SC 1.4.11.
- Meaningful images have `alt`; decorative ones `alt=""`; icon-only buttons have accessible names — SC 1.1.1, 4.1.2.
- Never use colour alone to convey state or meaning (add text, icon or pattern) — SC 1.4.1.
- Content reflows at 320 CSS px wide without horizontal scrolling — SC 1.4.10; text resizes to 200% — SC 1.4.4.

**Operable**
- Everything works with keyboard; logical tab order; no keyboard traps — SC 2.1.1, 2.1.2, 2.4.3.
- Visible focus on every interactive element; never `outline: none` without a replacement; focused element not hidden under sticky headers — SC 2.4.7, 2.4.11.
- Targets ≥ 24×24 CSS px or sufficiently spaced — SC 2.5.8.
- Respect `prefers-reduced-motion`; nothing flashes more than 3 times per second — SC 2.3.1; auto-moving content can be paused — SC 2.2.2.
- Skip link to main content on pages with repeated navigation — SC 2.4.1.
- Dragging actions have a single-pointer alternative — SC 2.5.7.

**Understandable**
- `lang` attribute on `<html>` — SC 3.1.1.
- Inputs have visible labels associated in code — SC 3.3.2, 1.3.1.
- Errors identified in text, with suggestions — SC 3.3.1, 3.3.3.
- Consistent navigation and component naming across pages — SC 3.2.3, 3.2.4.
- Don't require re-entering information already provided in the same process — SC 3.3.7; don't require cognitive tests for login (allow paste and password managers) — SC 3.3.8.

**Robust**
- Semantic HTML first: `button`, `a`, `nav`, `main`, headings in order, `label`, `table` for tabular data.
- ARIA only when no native element fits; roles, states and properties correct.
- Status updates announced via live regions — SC 4.1.3.

## Smells
- Text or muted text under 4.5:1 contrast. [measure]
- `outline: none` / `focus:outline-none` with no visible replacement. [code]
- `div`/`span` click handlers without role, tabindex and key handling. [code]
- Icon-only buttons without `aria-label` or visible text. [code]
- Images without `alt`. [code]
- Inputs with placeholder as the only label. [code, render]
- Skipped heading levels or multiple `h1`s used for styling. [code]
- Animations not guarded by `prefers-reduced-motion`. [code]
- Status conveyed by colour only (red/green dots with no text). [render]
- Horizontal scroll at 320–375px width. [render]
- Targets under 24×24 px. [measure]
- Missing `lang` on `<html>`. [code]

## Examples
- Good: a form with visible labels, errors in text below each field linked via `aria-describedby`, focus moved to the first error on submit, and a clear focus ring that meets 3:1.
- Bad: a dashboard where status is a green/red dot, nav icons have no labels, and grey-on-grey meta text is 2.8:1. Fix: add status text, accessible names, and darken the muted text to ≥ 4.5:1.

## Sources
- W3C, Web Content Accessibility Guidelines (WCAG) 2.2: https://www.w3.org/TR/WCAG22/
- W3C WAI, "How to Meet WCAG (Quick Reference)": https://www.w3.org/WAI/WCAG22/quickref/
- WHO (2023). Disability fact sheet (≈1.3 billion people, 16%): https://www.who.int/news-room/fact-sheets/detail/disability-and-health
