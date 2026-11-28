---
name: Hick's law
slug: hicks-law
group: decision
aliases: [Hick-Hyman law, decision time, number of choices, menu length]
baseline: false
applies_when:
  - menus, navigation, toolbars, action sets
  - onboarding and first-run screens
  - time-sensitive decisions (alerts, dialogs, checkout)
  - any screen where the main action competes with many others
skip_when:
  - expert users searching a familiar, well-ordered long list (alphabetical, searchable) — there decision time grows slowly
tensions:
  - progressive-disclosure: fewer visible choices, but hidden ones still need a visible path.
  - pareto: the 20% most used actions stay visible, the rest go behind a menu.
  - recognition-over-recall: removing choices can force recall; hide only the rarely needed.
related: [choice-overload, progressive-disclosure, cognitive-load, default-effect, pareto]
---

# Hick's law

> The time to make a decision grows with the number and complexity of choices.

## Intent
Each additional option adds to decision time, roughly logarithmically when options are equally likely and well ordered, and much worse when they're complex, unfamiliar or poorly organised. On screens this shows up as hesitation: a person facing a toolbar of fifteen equal buttons, or a homepage with twelve calls to action, stalls, scans, and often picks nothing.

The law is most useful as a prompt to ask: which choices does this person actually need to see right now? Keep those, make the likely one obvious, and move the rest out of the way. Order and grouping matter as much as count: a long but alphabetised and searchable list (countries) is fast, while a short list of vague, similar options is slow.

## When it matters
- **First-time users and landing pages**: too many paths and people take none.
- **Critical moments**: dialogs, errors, checkout. Two clear options beat five.
- **Time pressure**: alerts and on-call tools.

## When it doesn't
Well-structured long lists people search rather than read, and expert toolbars where muscle memory has replaced decision-making.

## Apply
- Cap the primary choices in any one decision: one primary action and at most one or two secondaries per view.
- In dialogs, two buttons with outcome-specific labels ("Delete project" / "Cancel"), never "OK" / "Cancel".
- Group long menus into labelled sections; put frequent items first.
- Highlight a recommended option when one fits most people.
- Make long lists searchable and ordered (alphabetical, recent, popular).
- Break complex decisions into steps when each step is simple.

## Smells
- More than 2 filled or prominent buttons in one view. [render]
- Navigation with 8+ top-level items and no grouping. [render]
- Dialogs with vague "OK/Cancel/Yes/No" labels or 3+ choices. [code, render]
- Landing heroes with three or more CTAs. [render]
- Long unordered lists without search. [render]

## Examples
- Good: an empty project screen with one primary "Create first task" and a quiet "Import from CSV" link.
- Bad: a dashboard header with "New", "Import", "Export", "Share", "Invite", "Upgrade" all as filled buttons. Fix: "New" primary, "Share" secondary, the rest in an overflow menu.

## Sources
- Hick, W. E. (1952). On the rate of gain of information. Quarterly Journal of Experimental Psychology 4(1).
- Hyman, R. (1953). Stimulus information as a determinant of reaction time. Journal of Experimental Psychology 45(3).
- Laws of UX, "Hick's Law": https://lawsofux.com/hicks-law/
