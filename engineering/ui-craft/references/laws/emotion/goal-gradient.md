---
name: Goal-gradient effect
slug: goal-gradient
group: emotion
aliases: [progress motivation, endowed progress, progress bars, steppers, completion tracking]
baseline: false
applies_when:
  - multi-step flows: onboarding, checkout, setup, forms over several pages
  - progress toward goals: courses, loyalty, quotas, profile setup
  - long operations with progress
skip_when:
  - single-step tasks; progress indicators add noise
tensions:
  - zeigarnik: open progress pulls people back; don't exploit it with fake incompleteness.
  - parkinsons-law: showing a long remaining path can discourage; keep steps few.
related: [zeigarnik, system-status, uniform-connectedness, peak-end]
---

# Goal-gradient effect

> The closer people get to a goal, the more effort they put into reaching it.

## Intent
Clark Hull observed rats running faster as they neared food; later research (Kivetz et al., 2006) found coffee-card customers bought more frequently as they approached a free coffee. Motivation increases with perceived proximity to completion. A related finding, the endowed progress effect, shows people are more likely to finish when they start with some progress already made (a 10-stamp card with 2 stamps pre-filled beats an 8-stamp card with none).

For interfaces: show progress, make it feel like people are already on their way, and make the remaining distance look short. Honest progress indicators help people finish; vague or never-ending flows leak people at every step.

## When it matters
- **Multi-step flows**: checkout, onboarding, applications.
- **Learning and habit products**: lessons, streaks, goals.
- **Long operations**: uploads, deployments, imports.

## When it doesn't
Single-screen tasks, and contexts where progress tracking would feel like pressure.

## Apply
- Show steps and position for multi-step flows ("Step 2 of 3"), with completed steps marked.
- Count steps already completed by the user (account created, email verified) so progress starts above zero honestly.
- Keep steps few and roughly equal in effort; a short last step finishes strong.
- Use determinate progress bars for operations with known length.
- Celebrate completion briefly; then show what's next.

## Smells
- Multi-step flows with no indicator of position or remaining steps. [render]
- Progress bars that stall or jump backwards. [code, render]
- Indeterminate spinners for long operations whose length is known. [code]
- Step indicators where steps vary wildly in effort. [render]

## Examples
- Good: a setup checklist "3 of 5 done" where account creation and email verification are already ticked.
- Bad: a checkout spread over 6 pages with no indicator, so every page could be the last. Fix: 3 steps (Details, Shipping, Payment) with a visible stepper.

## Sources
- Hull, C. L. (1932). The goal-gradient hypothesis and maze learning. Psychological Review 39(1).
- Kivetz, R., Urminsky, O., & Zheng, Y. (2006). The goal-gradient hypothesis resurrected. Journal of Marketing Research 43(1).
- Nunes, J. C., & Drèze, X. (2006). The endowed progress effect. Journal of Consumer Research 32(4).
- Laws of UX, "Goal-Gradient Effect": https://lawsofux.com/goal-gradient-effect/
