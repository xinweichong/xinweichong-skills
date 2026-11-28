# Proposal file format

`refine-design` writes its audits in this format so the result can feed any workflow: applied by the agent on confirmation, turned into issues, handed to another agent, or worked through by hand. Every item is a self-contained checkbox task.

## Location

`docs/ui-craft/<screen>-refine.md`. `<screen>` is a short kebab-case name (`dashboard`, `pricing`, `onboarding-flow`, or `app` for a whole-app audit). If the file exists, add a new dated section on top rather than overwriting.

## Severity

- **P0**: blocks the task or fails WCAG 2.2 AA (contrast, keyboard, focus, names, target size). Lost data, broken flows.
- **P1**: real friction or a strong slop tell visible on first view (gradient hero, emoji nav, missing empty/error states, wrong primary action).
- **P2**: inconsistency and moderate issues (off-scale spacing, mixed icon sets, number formats, weak hierarchy).
- **P3**: polish (exact values, small copy edits, minor alignment).

## Template

```markdown
# <Screen>: refine-design audit — YYYY-MM-DD

**Source:** files / URL / screenshot · **Rendered at:** 375, 768, 1280, 1920 · light/dark · **DESIGN.md:** found / created / missing
**Counts:** P0 n · P1 n · P2 n · P3 n

## Direction
Product · Character · World · Moments · Signature (from DESIGN.md, or as approved in this run)

## Laws
Every law in the index, from pass 14. Not-relevant rows keep the reason, so coverage can be checked.

| Law | Verdict | Why | Findings |
|---|---|---|---|
| fitts-law | baseline | — | P2 ×1 |
| hicks-law | relevant | 6 actions on the Plan toolbar, occasional users | P1 ×1 |
| steering-law | not relevant | no hover menus or sliders | — |

## What already works
Things to keep, so nobody "fixes" them. 3–6 bullets.

## Findings

### P0
- [ ] **<Pass>: <short title>**
  - Evidence: `src/components/Nav.tsx:42` · measured 2.9:1 on #1c1a18 · screenshot 375 light, top bar
  - Change: `text-zinc-500` → `text-zinc-400` (4.8:1)
  - Law: `accessibility-pour` · Sign: <name from signs.md, if any>

### P1
…

## Suggested DESIGN.md edits
- `old line` → `new line` — why

## Image prompts
Only when a visual slot is proposed. Prompt, aspect ratio, file name to save under.

## Open questions
Claims to verify (e.g. "Trusted by 10,000 teams"), choices that need the owner.
```

## Rules

- One finding per change. If one change fixes several signs, list them together on that one item.
- Evidence is required. A finding without a `file:line`, a measured value, or a named screenshot region is opinion; either find the evidence or drop it.
- Write the exact new value (class, token, hex, copy), not "improve contrast".
- Sort by severity, then by pass order.
- Cite laws by slug (`fitts-law`). The law files live in the ui-craft plugin, not in the audited repo, so relative links would break.
