---
name: Jakob's law
slug: jakobs-law
group: memory
aliases: [conventions, familiar patterns, platform conventions, consistency with other products]
baseline: true
applies_when:
  - every screen; especially navigation, forms, checkout, search, settings, auth
  - standard components (date pickers, selects, tabs, modals)
  - platform-native apps (iOS, Android, desktop conventions)
skip_when:
  - never skipped; innovation is allowed only where it clearly beats convention for this audience
tensions:
  - aesthetic-usability: a novel look is fine; novel behaviour on standard controls is costly.
  - mental-models: convention gives a model for free; deviate only when the product's behaviour truly differs.
related: [mental-models, similarity, recognition-over-recall, affordances-signifiers]
---

# Jakob's law

> People spend most of their time on other products, so they expect yours to work the same way.

## Intent
Every interface people have used trains expectations: the logo goes home, the cart icon is top-right, links are underlined or coloured, a magnifier means search, swiping down refreshes. These expectations are free usability: things that work the conventional way need no learning.

Breaking a convention costs every person who arrives with that expectation. Sometimes the cost is worth it, but it has to be a deliberate trade, not an accident of styling. Generated UI often breaks conventions without noticing: custom scrollbars that hide scroll position, links that look like plain text, a hamburger menu on desktop with lots of space, custom selects that don't respond to keyboard.

Jakob's law is not "copy competitors"; it says reuse **interaction patterns** people already know so their attention goes to your content and value, not to learning your controls.

## When it matters
- **Infrequent or first-time users**: they rely entirely on transferred knowledge.
- **Critical flows**: checkout, sign-in, payments. Surprise causes abandonment.
- **Platform apps**: OS conventions (back behaviour, gestures, menus).

## When it doesn't
When the product's core value is a new interaction model; even then, keep the surrounding chrome conventional.

## Apply
- Use native or well-established components for standard tasks: selects, date pickers, checkboxes, tabs; style them, don't reinvent their behaviour.
- Keep standard placements: logo top-left linking home, primary nav top or left, account menu top-right, search where people look for it.
- Links look like links; buttons look like buttons.
- Follow platform conventions on mobile (bottom tab bar on iOS, back gesture, pull to refresh).
- Introduce a new pattern only with a clear benefit for this audience, and teach it in place.

## Smells
- Custom form controls replacing native ones without keyboard and screen-reader support. [code]
- Links without any visual distinction from text. [render]
- Hamburger menu on wide desktop layouts with few nav items. [render]
- Logo not linking home; nav in an unusual position. [code, render]
- Scroll hijacking or custom scroll physics. [code]

## Examples
- Good: a SaaS checkout that looks distinctive but uses a standard form layout, native autofill and a familiar order summary on the right.
- Bad: a landing page where nav links are hidden in a floating pill that expands on hover. Desktop users don't find Pricing. Fix: visible nav links, one button.

## Sources
- Nielsen, J. (2000). End of Web Design. Nielsen Norman Group: https://www.nngroup.com/articles/end-of-web-design/
- Laws of UX, "Jakob's Law": https://lawsofux.com/jakobs-law/
