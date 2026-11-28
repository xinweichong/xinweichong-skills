---
name: Peak-end rule
slug: peak-end
group: emotion
aliases: [peak-end effect, memorable moments, completion moments, success states]
baseline: false
applies_when:
  - flows with a clear end: checkout, onboarding, submissions, deployments
  - moments of high emotion: errors, failures, waits, achievements
  - deciding where to invest delight and polish
skip_when:
  - continuous utility screens with no distinct episodes (though error moments still count)
tensions:
  - doherty-threshold: celebratory animations at the end must not slow repeat users.
  - occams-razor: delight must be earned and brief, not decoration.
  - selective-attention: frequent confetti becomes noise.
related: [goal-gradient, zeigarnik, aesthetic-usability, error-prevention-recovery]
---

# Peak-end rule

> People judge an experience mostly by how it felt at its most intense point and at its end, not by the average.

## Intent
Kahneman's research found that memories of experiences are dominated by two snapshots: the peak (best or worst moment) and the end. Duration and the average barely register. A long, mostly fine process that ends in a confusing error is remembered as bad; a tedious process that ends with a clear, satisfying confirmation is remembered well.

For interfaces, this tells you where to spend craft: make the worst moments less bad (errors, waits, failures) and the end moments clear and satisfying (confirmation, summary, next step). The ending also includes what happens after: a receipt email, a clear status page.

## When it matters
- **Transactional flows**: checkout, signup, submission confirmation.
- **Negative peaks**: errors, outages, payment failures, data loss scares.
- **Milestones**: first success, first publish, goal reached.

## When it doesn't
High-frequency, low-ceremony actions: no celebration for saving a file.

## Apply
- Design the confirmation screen: what happened, key details, what happens next, one clear next action.
- Treat error states as peaks: calm wording, specific cause, a way forward, work preserved.
- Add one small, brief moment of delight at genuine milestones (first project created), not routine actions.
- Make waits feel shorter: progress, useful content while waiting.
- End flows cleanly: don't hit people with an upsell or survey right at the end of a stressful task.

## Smells
- Flows ending with a bare "Success!" or redirect with no summary. [render]
- Error states with technical messages or dead ends. [render]
- Confetti or celebratory animation on routine actions. [code, render]
- Upsell modal immediately after completing a purchase or task. [render]

## Examples
- Good: a tax filing flow ending on a page with the submission reference, expected refund date, a downloadable PDF and "What happens next" in three lines.
- Bad: a 10-minute application whose final submit shows a raw 500 error and loses the input. That's the whole memory of the product. Fix: preserve input, explain, retry, and offer contact.

## Sources
- Kahneman, D., Fredrickson, B. L., Schreiber, C. A., & Redelmeier, D. A. (1993). When more pain is preferred to less. Psychological Science 4(6).
- Laws of UX, "Peak-End Rule": https://lawsofux.com/peak-end-rule/
