---
name: Doherty threshold
slug: doherty-threshold
group: time
aliases: [response time, 400ms, perceived performance, latency, optimistic UI]
baseline: false
applies_when:
  - any interaction that triggers network or heavy computation
  - search-as-you-type, filtering, live previews
  - page and route transitions, data-loading screens
  - mutations (save, like, send, reorder)
skip_when:
  - purely static content with no interaction latency
tensions:
  - system-status: when you can't be fast, be honest about progress.
  - common-fate: transitions and animations must not add perceived latency; keep them under ~200–300ms.
  - error-prevention-recovery: optimistic UI must roll back clearly when the server fails.
related: [system-status, peak-end, error-prevention-recovery]
---

# Doherty threshold

> Productivity soars when a system responds within about 400ms, fast enough that neither person nor computer waits on the other.

## Intent
Doherty and Thadani's 1982 IBM research found that when system response time fell below ~400ms, people's productivity rose sharply: they stayed in flow, worked faster and made more attempts. Classic response-time limits complement it: ~100ms feels instant, ~1s keeps the flow of thought uninterrupted though the delay is noticed, ~10s is the limit of attention.

Above the threshold, people disengage: they wonder whether the click registered, click again, switch tabs. Much of the fix is perceptual: respond to the input instantly (pressed state, optimistic update, skeleton), even if the actual work takes longer.

## When it matters
- **High-frequency interactions**: every delay compounds.
- **Search and filtering**: results should keep up with typing.
- **Mobile and slow networks**: where latency is worst.

## When it doesn't
Intentional waits that build confidence (e.g. a brief "Checking…" for security) are fine if honest and short.

## Apply
- Acknowledge every input within 100ms: pressed state, spinner in the button, optimistic change.
- Use optimistic UI for low-risk mutations (like, reorder, toggle), with clear rollback on failure.
- Under 1s: no loader needed, or a subtle one after a ~300ms delay to avoid flashes.
- 1–10s: skeletons matching the final layout, or a progress indicator.
- Over 10s: determinate progress, allow leaving and notify on completion.
- Reserve space for loading content (explicit image sizes, skeletons) so nothing jumps when it loads.
- Debounce search input ~150–300ms; show results as they arrive.
- Keep UI transitions short: 150–250ms for most, never blocking input.

## Smells
- Buttons with no pressed or loading state on async actions. [code, render]
- Full-page spinners for partial updates. [render]
- Skeletons that don't match the final layout, causing layout shift. [render]
- Images without width/height or aspect-ratio. [code]
- Long entrance animations delaying content (>400ms). [code]
- Mutations that wait for the server before reflecting any change. [code]

## Examples
- Good: starring an item fills the star instantly; if the request fails, it reverts with a short error toast.
- Bad: a search box that triggers a full page reload per query, showing a blank screen for 1.5s. Fix: debounced client-side fetch, results update in place, previous results stay until new ones arrive.

## Sources
- Doherty, W. J., & Thadani, A. J. (1982). The economic value of rapid response time. IBM.
- Nielsen, J. (1993). Response Times: The 3 Important Limits: https://www.nngroup.com/articles/response-times-3-important-limits/
- Laws of UX, "Doherty Threshold": https://lawsofux.com/doherty-threshold/
