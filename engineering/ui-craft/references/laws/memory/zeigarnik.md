---
name: Zeigarnik effect
slug: zeigarnik
group: memory
aliases: [unfinished tasks, open loops, incomplete tasks, progress persistence]
baseline: false
applies_when:
  - onboarding checklists, profile completion, setup flows
  - long forms or multi-session tasks (drafts, applications)
  - content consumption with progress (courses, series)
skip_when:
  - the "incompleteness" is artificial and serves engagement metrics over the user's goal
tensions:
  - peak-end: nagging people about unfinished tasks sours the experience; remind, don't pressure.
  - parkinsons-law: open-ended tasks expand; give clear, finite scopes.
related: [goal-gradient, system-status, peak-end]
---

# Zeigarnik effect

> People remember unfinished tasks better than finished ones; an open loop keeps pulling at attention until it's closed.

## Intent
An interrupted or incomplete task stays active in memory, creating a mild tension to finish it. Interfaces can use this honestly: showing people where they left off and what's left helps them return to and complete things they actually want to complete, like setting up an account or finishing an application.

It also explains why losing in-progress work is so painful, and why showing clear progress matters. The line to watch is manipulation: fake incomplete states ("Your profile is 60% complete!" for optional fields that only serve the product) exploit the tension against the user's interest.

## When it matters
- **Onboarding and setup**: a short checklist of genuinely useful steps.
- **Long tasks split over sessions**: drafts, applications, multi-page forms.
- **Learning products**: lessons and course progress.

## When it doesn't
Single-session, quick tasks; showing progress there is noise.

## Apply
- Save drafts automatically and show "Draft saved" status; restore in-progress work on return.
- Show a resume point prominently ("Continue: Step 3 of 5, Shipping").
- Onboarding checklists: 3–5 genuinely useful items, show completed ones as done, allow dismissing the whole checklist.
- Only count steps that serve the user; never inflate incompleteness to drive engagement.
- When a task completes, close the loop visibly (confirmation, summary).

## Smells
- Long forms that lose input on navigation or refresh. [code, render]
- No "continue where you left off" for multi-session tasks. [render]
- Profile completion meters counting optional or product-serving fields. [render]
- Onboarding checklists that can't be dismissed. [render]

## Examples
- Good: a grant application portal that autosaves every field, shows "Section 3 of 6", and lists the remaining sections on the dashboard.
- Bad: a "Complete your profile (40%)" bar that demands a phone number and job title that the product doesn't need. Fix: remove the meter or count only setup that unlocks real value.

## Sources
- Zeigarnik, B. (1927). Über das Behalten von erledigten und unerledigten Handlungen. Psychologische Forschung 9.
- Laws of UX, "Zeigarnik Effect": https://lawsofux.com/zeigarnik-effect/
