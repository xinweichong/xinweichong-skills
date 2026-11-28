---
name: Serial position effect
slug: serial-position
group: attention
aliases: [primacy effect, recency effect, first and last items, list order]
baseline: false
applies_when:
  - ordering navigation items, menus, tabs and lists
  - tab bars and bottom navigation
  - onboarding sequences, feature lists, pricing lists
  - anything people must remember after seeing it
skip_when:
  - lists with an inherent order people expect (alphabetical, chronological, numerical)
tensions:
  - jakobs-law: convention may place items regardless of importance (Settings last, Home first). Convention usually wins.
  - hicks-law: shortening the list reduces the middle-item problem more than reordering it.
related: [scanning-patterns, working-memory-chunking, peak-end, hicks-law]
---

# Serial position effect

> People best remember and notice the first and last items in a series; the middle blurs.

## Intent
Memory for lists is U-shaped. The first items get extra rehearsal and enter longer-term memory (primacy); the last items are still in working memory (recency). Items in the middle get the least attention and are recalled worst.

For interfaces this means order is not neutral. The start and end of a nav bar, menu or feature list are prime positions; the middle is where items get lost. Put the most important or most used items at the ends, and keep lists short so there is less middle.

## When it matters
- **Navigation**: the first and last slots of a tab bar get used most.
- **Marketing pages and feature lists**: lead and close with the strongest points.
- **Onboarding and instructions**: the first and last steps are remembered.

## When it doesn't
Lists that must follow an inherent order (dates, alphabetical directories) or a strong convention.

## Apply
- Put the most important or frequent items first and last in navigation; the least used in the middle.
- On mobile tab bars: primary destination first, account/profile last.
- In lists of features or benefits, lead with the strongest and end with the second-strongest.
- Keep lists short (5–7 visible items) so the middle is small; disclose the rest ([progressive-disclosure](../complexity/progressive-disclosure.md)).
- End flows with a clear summary step: the last thing seen is what people remember.

## Smells
- The primary destination buried in the middle of a long nav. [render]
- Long menus (10+ items) with no grouping. [render]
- Feature list that opens and closes with the weakest points. [render]

## Examples
- Good: a bottom nav with Home first, Search second, Create in the middle as a distinct action, Inbox and Profile last.
- Bad: a sidebar with 14 items where Projects, the main destination, sits seventh. Fix: Projects first, group the rest, move rarely used items into a settings area.

## Sources
- Ebbinghaus, H. (1885/1913). Memory: A Contribution to Experimental Psychology.
- Murdock, B. B. (1962). The serial position effect of free recall. Journal of Experimental Psychology 64(5).
- Laws of UX, "Serial Position Effect": https://lawsofux.com/serial-position-effect/
