---
name: Recognition over recall
slug: recognition-over-recall
group: memory
aliases: [recognition rather than recall, visible options, autocomplete, recent items]
baseline: false
applies_when:
  - search, filters, command entry, form inputs with known valid values
  - navigation and finding features
  - icon-only controls
  - returning users resuming work
skip_when:
  - expert power features where typing from memory is faster (command lines, shortcuts) — offer recall as an accelerator, not a requirement
tensions:
  - progressive-disclosure: hidden options can't be recognised; their trigger must be visible and named.
  - occams-razor: removing labels to simplify turns recognition into recall.
  - cognitive-load: showing every option to support recognition can overload; show the likely ones.
related: [working-memory-chunking, mental-models, jakobs-law, affordances-signifiers, default-effect]
---

# Recognition over recall

> It's far easier to recognise something you see than to retrieve it from memory, so show options rather than asking people to remember them.

## Intent
Recognition needs only a cue to match against memory; recall needs the person to generate the answer unaided. Multiple choice is easier than an essay for the same reason. Interfaces that demand recall (remembering a command name, a valid value, where a feature lives, what an unlabelled icon means) put work on people that the screen could carry.

This is why menus beat command lines for most people, why autocomplete and recent items are so effective, and why icon-only buttons hurt everyone except daily experts.

## When it matters
- **Infrequent users**: they don't remember where things are or what things are called.
- **Inputs with a known set of valid values**: countries, tags, assignees, dates.
- **Returning to work**: recent files, last search, continue where you left off.

## When it doesn't
Expert tools can add recall-based accelerators (command palette, shortcuts, query syntax), as long as the recognition path still exists.

## Apply
- Label icons with text, or at minimum give them tooltips plus accessible names; icon-only is acceptable only for universal icons (search, close, menu) or heavy-use expert toolbars.
- Prefer select, combobox and autocomplete over free text when values come from a known set.
- Show recent and frequent items (recent searches, recently viewed, recently used tags).
- Keep the current location and state visible: breadcrumbs, active nav item, applied filters as chips.
- Show format examples in placeholders or helper text ("e.g. 2026-11-28") rather than expecting people to know the format.
- In command palettes, show suggestions on open, before anything is typed.

## Smells
- Icon-only buttons with uncommon icons and no visible label. [render]
- Free-text inputs for values with a fixed set. [code, render]
- Applied filters not visible once the filter panel closes. [render]
- Empty search/command box with no suggestions or recent items. [render]
- Format requirements revealed only in an error after submit. [render]
- Navigation with no active-state indicator. [render]

## Examples
- Good: an "Assign to" field that opens with recently assigned teammates at the top and filters as you type.
- Bad: a toolbar of eight custom icons with no labels; new users hover each one to find "Export". Fix: label the frequent ones, group the rest under a labelled menu.

## Sources
- Nielsen, J. (1994). 10 usability heuristics, #6 Recognition rather than recall: https://www.nngroup.com/articles/recognition-and-recall/
