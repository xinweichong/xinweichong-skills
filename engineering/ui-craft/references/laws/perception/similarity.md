---
name: Law of similarity
slug: similarity
group: perception
aliases: [gestalt similarity, consistency, visual consistency, same thing same look]
baseline: true
applies_when:
  - any screen with repeated elements: lists, cards, nav items, buttons, tags, table rows
  - a design system or component library exists, or should
  - interactive and non-interactive elements must be told apart
skip_when:
  - never skipped; it reduces to "same role, same look" on simple screens
tensions:
  - von-restorff: similarity makes the set uniform so the one exception can stand out. Too much variety kills both: nothing groups and nothing pops.
  - aesthetic-usability: designers add variety to make screens "interesting". Put variety in content (images, data), keep the chrome similar.
related: [proximity, jakobs-law, affordances-signifiers, von-restorff, mental-models]
---

# Law of similarity

> Things that look alike are read as alike: same group, same role, same behaviour.

## Intent
People sort what they see by shared appearance (colour, shape, size, weight, texture) automatically. A screen uses this to teach its own vocabulary: if every link is the same blue and every primary button the same filled shape, a person learns the rule once and applies it everywhere. Each consistent pairing of look and meaning is one less thing to figure out.

The flip side is a promise. When two things look the same, people expect them to behave the same. A blue word that isn't a link, a card that looks clickable but isn't, two buttons with identical styling where one deletes data: these break the promise and teach people to distrust the screen, so they slow down and second-guess everything.

Similarity also works in reverse: things that *differ* in appearance are read as different in kind. Gratuitous variety (five button styles, three link colours, cards with differing radii) implies distinctions that do not exist, and people waste effort looking for the meaning.

## When it matters
- **Large apps with many screens**: consistency compounds; each screen reuses what earlier ones taught.
- **Novices**: they rely on visual cues to infer function; inconsistency stalls them.
- **Data-dense views**: status, type and category are best carried by one consistent visual channel each.

## When it doesn't
It always applies. What changes is how strictly: a marketing page may vary section styles for rhythm, as long as interactive elements stay consistent.

## Apply
- One visual treatment per role: one primary button style, one secondary, one link style, one destructive style. Map these to components, not ad-hoc classes.
- Interactive and static elements must differ visibly. Do not colour static text in the link colour or style labels like buttons.
- Repeated items (cards, rows, nav items) share size, padding, radius, type and icon treatment. Vary content, not chrome.
- Encode one dimension per channel: colour for status, icon for type, position for priority. Don't use colour for both status and category on the same screen.
- When something really is different (a destructive action, a disabled state), make it differ on more than one channel (colour plus label or icon), not only a subtle tint.

## Smells
- More than three button styles, or more than one link colour, on one screen. [render, measure]
- Static text or headings coloured like links. [render]
- Cards in the same grid with different paddings, radii or heading sizes. [code, measure]
- Icons from mixed sets or at mixed sizes and stroke widths. [code, render]
- Status shown with different colours for the same state across screens. [code]
- A card styled exactly like the clickable cards next to it but not clickable. [code, render]

## Examples
- Good: a project list where every row is a 40px row with the same icon column, the same mono timestamp and a status dot in one of three colours used identically app-wide.
- Bad: a dashboard where KPI cards each use a different accent colour and icon background. People look for a meaning in the colours and find none. Fix: neutral cards, accent only on the one figure that matters.

## Sources
- Wertheimer, M. (1923). Laws of organization in perceptual forms.
- Laws of UX, "Law of Similarity": https://lawsofux.com/law-of-similarity/
- Nielsen, J. (1994). 10 usability heuristics, #4 Consistency and standards: https://www.nngroup.com/articles/ten-usability-heuristics/
