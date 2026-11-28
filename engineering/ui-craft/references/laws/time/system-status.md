---
name: Visibility of system status
slug: system-status
group: time
aliases: [feedback, loading states, empty states, error states, UI states, progress indicators]
baseline: true
applies_when:
  - every component that loads, saves, syncs, fails or can be empty
  - multi-step flows and long operations
  - collaborative or real-time features
skip_when:
  - never skipped for components with async data or actions
tensions:
  - doherty-threshold: fast responses need less status; slow ones need more.
  - selective-attention: status messages styled like banners get ignored.
  - occams-razor: status is never "extra"; style it quietly instead of removing it.
related: [doherty-threshold, error-prevention-recovery, zeigarnik, goal-gradient, paradox-active-user]
---

# Visibility of system status

> Always keep people informed about what's going on, through timely, appropriate feedback.

## Intent
Nielsen's first heuristic. People act with confidence only when they know what state the system is in: is it loading, did it save, did it fail, is there nothing here or is it still coming, where am I in this flow? Without feedback, people repeat actions (double-submits), abandon working processes, or trust results that are stale.

Every component that shows data has more than one state: **loading, empty, partial, ideal, error**, often also **offline, disabled, stale**. Generated UIs typically design only the ideal state with perfect mock data. Real users see the other states constantly, and those are where trust is won or lost.

## When it matters
- **Async data**: every fetch has loading, empty and error states.
- **Saves and mutations**: did it work?
- **Long or multi-step processes**: where am I, how long is left?
- **Collaborative apps**: who else is here, is my copy current?

## When it doesn't
Static content.

## Apply
- Design every state for every data component: loading (skeleton matching the layout), empty (explains and offers the first action), partial/sparse, ideal, error (what happened, retry), plus long-content and overflow cases.
- Save feedback: "Saving…" → "Saved" with time, or an undo toast for actions.
- Buttons show in-progress state and keep their label width (no layout jump).
- Show current location: active nav item, breadcrumbs, step indicator ("Step 2 of 4").
- Show freshness where it matters: "Updated 2 min ago", live indicators.
- Offline and sync state visible in apps that work offline.
- Announce status changes to assistive tech (`aria-live="polite"` for async updates).

## Smells
- Data components with no loading, empty or error state in code. [code]
- Empty states showing "No data" or nothing at all. [render]
- Submit buttons without disabled/loading state (double-submit risk). [code]
- No save confirmation for edits. [render]
- No active state in navigation. [render]
- Errors only logged to console. [code]
- Async status changes not announced to screen readers. [code]

## Examples
- Good: a table that shows a 6-row skeleton while loading, an illustrated "No invoices yet · Create invoice" empty state, and an inline "Couldn't load invoices · Retry" on failure.
- Bad: a dashboard rendered only with mock data; in production with a new account it shows axes with no data and no explanation. Fix: design empty states for every widget.

## Sources
- Nielsen, J. (1994). 10 usability heuristics, #1 Visibility of system status: https://www.nngroup.com/articles/visibility-system-status/
- Vercel, Web Interface Guidelines: https://github.com/vercel-labs/web-interface-guidelines
- W3C, WCAG 2.2 SC 4.1.3 Status Messages: https://www.w3.org/WAI/WCAG22/Understanding/status-messages
