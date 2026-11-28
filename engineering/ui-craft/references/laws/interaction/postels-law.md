---
name: Postel's law
slug: postels-law
group: interaction
aliases: [robustness principle, be liberal in what you accept, forgiving input, input tolerance]
baseline: false
applies_when:
  - form inputs: phone numbers, dates, card numbers, addresses, names, emails
  - search and command inputs
  - paste and import flows
  - responsive layouts that must handle any content length or device
skip_when:
  - security-sensitive inputs where strictness protects the user (passwords are taken exactly as typed)
tensions:
  - error-prevention-recovery: accept liberally, then normalise and confirm; don't silently guess wrong.
  - default-effect: inferred values become defaults; show them so people can correct them.
related: [error-prevention-recovery, mental-models, accessibility-pour, system-status]
---

# Postel's law

> Be liberal in what you accept and conservative in what you send.

## Intent
Originally a networking principle, it maps cleanly onto interfaces: people enter information in many reasonable formats, with spaces, dashes, capital letters, leading zeros, pasted whitespace. A forgiving interface accepts all of them and normalises behind the scenes. An unforgiving one rejects valid human input because it doesn't match a developer's regex, and makes the person do the formatting work.

"Conservative in what you send" means the interface's output is clean and predictable: consistent formats in display, clear messages, stable layouts. It also covers robustness to content: layouts that survive long names, missing images, empty states and unusual languages.

## When it matters
- **Forms**: the biggest source of needless errors.
- **International audiences**: names, addresses and phone formats vary widely.
- **Paste-heavy workflows**: codes, IDs, addresses copied from elsewhere.

## When it doesn't
Passwords and security codes: accept exactly what's typed (but don't block paste). And never accept ambiguous input silently when guessing wrong is costly; ask instead.

## Apply
- Strip spaces, dashes and formatting from numbers before validating; allow paste into formatted fields.
- Accept dates in several formats or use a date picker with typing allowed; show the interpreted value.
- Trim whitespace; treat emails case-insensitively for matching.
- Don't impose arbitrary limits on names (length, characters); support Unicode.
- Never block paste in any field, including passwords and confirmation fields.
- Layouts survive content extremes: long words wrap or truncate with a tooltip, missing images fall back, empty states exist.
- Display output in one consistent format.

## Smells
- Validation errors for spaces or dashes in phone or card numbers. [code, render]
- `onPaste` prevented or `maxLength` cutting off pasted codes. [code]
- Name fields rejecting apostrophes, hyphens or non-Latin characters. [code]
- Layout breaking with long names or translated strings. [render]
- Date inputs accepting only one strict format with no picker. [render]

## Examples
- Good: a card field that accepts "4111 1111-1111 1111", displays it grouped as 4-4-4-4, and detects the card brand.
- Bad: a sign-up that rejects "O'Brien" as an invalid name. Fix: accept any non-empty name; validate only what you really need.

## Sources
- Postel, J. (1980). RFC 761, Transmission Control Protocol.
- Laws of UX, "Postel's Law": https://lawsofux.com/postels-law/
- Vercel, Web Interface Guidelines (forms): https://github.com/vercel-labs/web-interface-guidelines
