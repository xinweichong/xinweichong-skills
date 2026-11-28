---
name: Tesler's law
slug: teslers-law
group: complexity
aliases: [conservation of complexity, irreducible complexity, who absorbs complexity]
baseline: false
applies_when:
  - simplifying a complex domain (finance, scheduling, infrastructure, tax, configuration)
  - deciding what the system should infer vs ask
  - redesigns that aim to "make it simpler"
skip_when:
  - the task is genuinely simple; there is no hidden complexity to move
tensions:
  - occams-razor: you can remove unnecessary complexity, but not the irreducible kind; Tesler asks where the rest goes.
  - mental-models: hiding complexity behind a simple model is good until edge cases leak and the model breaks.
  - default-effect: defaults are the primary place the system absorbs complexity.
related: [default-effect, progressive-disclosure, occams-razor, cognitive-load, postels-law]
---

# Tesler's law

> Every task has a core of complexity that can't be removed; it can only be moved between the user and the system.

## Intent
Larry Tesler's observation: when a design "simplifies" a task, the complexity doesn't vanish; someone still has to deal with it. Either the user does (by entering more information, making more decisions, understanding more rules) or the system does (by inferring, defaulting, automating, handling edge cases). Good design moves as much of it as possible onto the system, because the system's developers handle it once while every user would otherwise handle it every time.

The trap is false simplicity: hiding options without handling what they were for. A one-field "smart" input that fails on edge cases with no recourse is not simpler; it just moved the complexity to a support ticket. Tesler also warns against over-abstracting: some complexity is the user's own and they need control over it.

## When it matters
- **Complex domains**: the screen can either expose the domain's complexity or absorb it.
- **Setup and configuration**: auto-detect what can be detected.
- **"Make this simpler" redesigns**: check where the removed complexity went.

## When it doesn't
Simple tasks with no hidden complexity, and expert users who want explicit control over complex choices.

## Apply
- List the decisions and inputs the task needs. For each, ask: can the system infer it, default it, or remember it? If yes, do that and show the result so it can be corrected.
- Auto-detect: timezone, locale, card brand, file type, address from postcode.
- Handle edge cases in the system with a clear escape hatch (manual entry, "Edit details").
- Never hide a necessary decision without handling it; if it can't be automated, keep it visible and well explained.
- When simplifying, write down where each removed piece of complexity went.

## Smells
- Asking for information the system already has or can infer. [render]
- Forms forcing users to understand internal rules (e.g. choose a "billing anchor"). [render]
- Simplified flows with no escape hatch for edge cases. [render]
- "Smart" inputs that fail silently on unusual input. [code, render]

## Examples
- Good: an expense app reading the receipt photo and filling amount, date and merchant, with every field editable.
- Bad: a scheduling form asking for the user's UTC offset. Fix: detect the timezone, show it, allow changing it.

## Sources
- Saffer, D. (2009). Designing for Interaction, 2nd ed. New Riders. (Tesler interview.)
- Laws of UX, "Tesler's Law": https://lawsofux.com/teslers-law/
