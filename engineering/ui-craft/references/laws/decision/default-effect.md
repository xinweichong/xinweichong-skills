---
name: Default effect
slug: default-effect
group: decision
aliases: [defaults, smart defaults, preselection, opt-in vs opt-out]
baseline: false
applies_when:
  - forms with options most people answer the same way
  - settings and configuration
  - plan, quantity, shipping, date and time pickers
  - privacy, notification and consent choices
skip_when:
  - there is no option most people would choose; a default would be a guess that misleads
tensions:
  - choice-overload: defaults relieve overload, but a self-serving default (opt-in to marketing) is a dark pattern.
  - progressive-disclosure: hidden options must be hidden at the right default.
  - teslers-law: good defaults are where the system absorbs complexity.
related: [progressive-disclosure, teslers-law, choice-overload, paradox-active-user]
---

# Default effect

> Most people keep whatever is preselected; the default is the most powerful choice a designer makes.

## Intent
People stick with defaults for many reasons: effort (changing takes work), implied endorsement (the default looks like the recommended option), and uncertainty. Because most people never change settings ([paradox-active-user](../complexity/paradox-active-user.md)), the default effectively *is* the setting for the majority.

That makes defaults both a usability tool and an ethical one. A good default is the option that serves most people best, given what you know about them. A bad default is either a lazy one (empty fields that could have been prefilled) or a self-serving one (pre-checked newsletter, maximum data sharing).

## When it matters
- **Forms**: prefilled country from locale, today's date, the most common quantity.
- **Settings**: most people's experience is the default experience.
- **Privacy and consent**: legal and ethical stakes; defaults should protect the user.

## When it doesn't
When no option is right for most people, or the choice is personal and consequential (gender, payment method). Leave it unselected and ask.

## Apply
- Prefill what you can infer: locale, timezone, currency, name from the account, last-used values.
- Choose defaults for the typical person in the context brief, not for the product's metrics.
- Privacy-protective and notification-quiet by default; marketing opt-ins unchecked.
- Make the default visible and easy to change, not buried.
- Remember a person's choices and make them the next default.
- In design systems and tokens, defaults should be the sensible, accessible option (focus ring on, contrast-safe colours).

## Smells
- Empty fields for values the system already knows (email, country, date). [render]
- Pre-checked marketing, data sharing or add-on purchase boxes. [code, render]
- Dropdowns defaulting to the first alphabetical option rather than the likely one. [code]
- Expensive or upsell option preselected. [render]

## Examples
- Good: a meeting scheduler defaulting to the next free 30-minute slot in the user's timezone, with the duration they used last time.
- Bad: a signup with "Send me product updates and partner offers" pre-checked. Fix: unchecked by default, or a separate opt-in after signup.

## Sources
- Johnson, E. J., & Goldstein, D. (2003). Do defaults save lives? Science 302(5649).
- Thaler, R. H., & Sunstein, C. R. (2008). Nudge. Yale University Press.
- Nielsen Norman Group, "The Power of Defaults": https://www.nngroup.com/articles/the-power-of-defaults/
