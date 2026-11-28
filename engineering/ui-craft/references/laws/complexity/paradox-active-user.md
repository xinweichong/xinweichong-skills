---
name: Paradox of the active user
slug: paradox-active-user
group: complexity
aliases: [active user, users don't read manuals, learning by doing, skip onboarding]
baseline: false
applies_when:
  - onboarding, tutorials, product tours, help docs
  - new or complex features that need explanation
  - empty states for first-time users
skip_when:
  - formal training contexts where users are required to learn before use (regulated tools); even there, design for in-place help
tensions:
  - progressive-disclosure: hiding things in "advanced" assumes users will go looking; active users won't.
  - default-effect: because users don't explore settings, defaults decide their experience.
  - zeigarnik: onboarding checklists can motivate, but forced tours get skipped.
related: [default-effect, recognition-over-recall, mental-models, system-status, progressive-disclosure]
---

# Paradox of the active user

> People never read the manual; they start using the software immediately, even when learning first would save them time.

## Intent
People come to software to get something done, not to learn the software. They skip intros, dismiss tours, ignore help links and start clicking. This is rational from their point of view (the payoff of learning is uncertain, the task is now), even if it means they never discover faster ways of working.

Design must meet them where they are: teach in context, at the moment of need, through the interface itself. Help that lives in a separate place (docs, a tour at signup, a video) is mostly unseen. Help embedded in empty states, placeholders, inline hints and sensible defaults is seen because it's in the path.

## When it matters
- **First run and onboarding**: tours are dismissed; empty states are read.
- **Complex features**: explain them where they're used.
- **Power features**: shortcuts and advanced options should surface in context (e.g. shortcut hint in tooltips).

## When it doesn't
It always holds to some degree. Even motivated learners skim.

## Apply
- Replace multi-step product tours with contextual hints at the point of use, shown once.
- Design empty states to teach: what this area is for, one primary action to start, maybe an example or template.
- Put shortcuts and power features where people already are (shortcut hints in menus and tooltips).
- Make the default path work without any reading.
- Keep help text short, specific and next to the thing it explains.
- Allow learning by doing safely: undo, drafts, sample data.

## Smells
- Modal product tours on first login with many steps. [render]
- Empty states that are blank or just "No data". [render]
- Key behaviour only explained in external docs. [render]
- Long instructions above a form instead of hints at each field. [render]

## Examples
- Good: an empty dashboard showing "No deployments yet" with a "Deploy your first project" button and a link to import from Git.
- Bad: a 7-step tooltip tour on signup that people dismiss at step 1, and then an empty white page. Fix: no tour; an instructive empty state and a hint the first time a key feature is visible.

## Sources
- Carroll, J. M., & Rosson, M. B. (1987). Paradox of the active user. In Interfacing Thought. MIT Press.
- Laws of UX, "Paradox of the Active User": https://lawsofux.com/paradox-of-the-active-user/
