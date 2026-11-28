---
name: Parkinson's law
slug: parkinsons-law
group: time
aliases: [work expands to fill time, time-boxing, task duration, expected time]
baseline: false
applies_when:
  - forms and checkouts where completion time matters
  - flows with estimated durations (setup, surveys, applications)
  - features that can set expectations about time (timers, deadlines)
skip_when:
  - leisurely, exploratory experiences (browsing, reading, creative tools) where speed isn't the goal
tensions:
  - goal-gradient: showing remaining time or steps motivates completion.
  - error-prevention-recovery: rushing people with artificial timers causes errors; never use fake urgency.
related: [goal-gradient, default-effect, doherty-threshold, teslers-law]
---

# Parkinson's law

> Any task expands to fill the time available for it.

## Intent
Originally about bureaucracy, the law applies to users too: when a task feels open-ended, people take longer, deliberate more and drift. When a task feels short and bounded, they finish. Interfaces shape the perceived size of a task: a long form signals a long task; a clear "2 minutes" estimate and a short first step signal a bounded one.

The designer's job is to shrink the actual task (autofill, defaults, fewer fields) and to set honest expectations about its size. The anti-pattern is fake urgency (countdown timers that reset, "only 2 left!"), which exploits time pressure against the user's interest.

## When it matters
- **Checkout and signup**: completion speed affects completion rate.
- **Surveys and applications**: a stated, accurate duration increases completion.
- **Productivity tools**: time-boxing features (focus timers, due dates) help people bound their own work.

## When it doesn't
Experiences where lingering is the point.

## Apply
- Shorten the task: autofill (`autocomplete` attributes), saved details, one-click options, fewer fields.
- State accurate duration for long flows ("About 3 minutes").
- Show the size of the task: step count or progress.
- Get people to a meaningful result quickly; defer optional steps until after.
- Never use fake countdowns or scarcity.

## Smells
- Checkout forms without `autocomplete` attributes. [code]
- Long flows with no estimate or step indicator. [render]
- Optional fields mixed into required steps of a signup. [render]
- Countdown timers or scarcity messages not backed by real constraints. [code, render]

## Examples
- Good: a checkout with Apple Pay/Google Pay up front and an address form using browser autofill.
- Bad: a 25-question onboarding survey before people can see the product. Fix: 2 questions that change the experience, the rest optional later.

## Sources
- Parkinson, C. N. (1955). Parkinson's Law. The Economist.
- Laws of UX, "Parkinson's Law": https://lawsofux.com/parkinsons-law/
