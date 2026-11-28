---
name: Progressive disclosure
slug: progressive-disclosure
group: complexity
aliases: [staged disclosure, advanced settings, show more, layered UI]
baseline: false
applies_when:
  - a feature has many options but most people need only a few
  - mixed audience of novices and experts on the same screen
  - long forms or setup flows with optional or conditional sections
  - settings pages, filters, configuration, onboarding
skip_when:
  - the hidden option is needed by most people most of the time (hiding it adds a click for everyone)
  - expert, high-frequency tools where the user already knows what they want and a dense, all-visible layout is faster
  - the screen already has few options; there is nothing to stage
tensions:
  - recognition-over-recall: hidden things must be remembered to exist. Every disclosure needs a visible, well-named trigger, or the feature effectively disappears.
  - fitts-law: each layer adds a click. Disclose only what most people never need, not what they need second.
  - paradox-active-user: people skip setup and instructions, so do not hide something essential behind an "advanced" step they will never open; put it in context where it's needed.
related: [cognitive-load, hicks-law, pareto, default-effect, teslers-law, choice-overload]
---

# Progressive disclosure

> Show what most people need now; reveal the rest when, and only when, someone asks for it.

## Intent
Every visible option competes for attention and adds to the decision a person has to make (see [hicks-law](../decision/hicks-law.md) and [cognitive-load](cognitive-load.md)). Most features follow a steep usage curve: a handful of options serve nearly everyone, and a long tail serves a few. Showing the whole tail to everyone makes the common path slower and the screen intimidating, especially to people who don't yet know which options are safe to ignore.

Progressive disclosure sorts options into layers by how often and by whom they are needed. The first layer is optimised for the common case; deeper layers are one deliberate action away. It works because it moves complexity in **time** rather than deleting it: the expert still has every control, and the novice is never forced to parse them.

It fails when the sorting is wrong, or when the way into a deeper layer is invisible or vaguely named. Then the person who needs the option cannot find it, and the feature might as well not exist.

## When it matters
- **Mixed audiences**: the strongest case. Novices get a calm first layer; experts get a reliable path to depth.
- **Infrequent tasks** (setup, billing, account settings): people arrive without a mental model, so a short first layer prevents paralysis.
- **Mobile**: limited space makes layering mandatory rather than optional.
- **High stakes**: risky or irreversible options belong behind a deliberate step, which doubles as error prevention.

## When it doesn't
- Expert tools used all day, where people know exactly which control they want: hiding things behind toggles slows them down. Prefer density with strong grouping and shortcuts.
- When usage data or the brief shows the "advanced" option is used by most people. Then it is not advanced; promote it.
- More than two levels deep. Nested disclosures inside disclosures lose people; restructure instead.

## Apply
- Sort options by frequency and audience before drawing anything: what does the primary job on this screen need? That set is layer one. Everything else goes in layer two.
- Keep layer one complete for the common case: a person who never opens layer two must be able to finish.
- Name the trigger by what it reveals ("Shipping options", "Custom domain", "3 more filters"), not "Advanced" or "More" alone. Show a count when listing hidden items.
- Reveal in place (accordion, inline expansion, popover) for small additions; use a separate page or step only for a whole sub-task.
- Show a hint of state that lives in a hidden layer: "Custom domain: example.com" on the collapsed row, so people don't have to open it to know what's set.
- Remember open/closed state per user when the screen is used repeatedly.
- Stop at two levels. If you need a third, the information architecture is wrong.
- Pair with sensible defaults ([default-effect](../decision/default-effect.md)) so hidden options are hidden *set to the right value*.

## Smells
- A form or settings page that shows every option at once, with most people needing a few. [render]
- A disclosure trigger named only "Advanced", "More" or "…" with no hint of what's inside. [render, code]
- A setting most people need placed behind a disclosure (e.g. the field required to finish the task is collapsed by default). [render]
- Collapsed sections that hide non-default state with no summary on the collapsed row. [render]
- Disclosure nested three or more levels deep. [code, render]
- A wizard that splits a short, simple form into many steps just to look progressive. [render]

## Examples
- Good: a "Create project" dialog with name and template visible, and a "Repository, region and access settings" row collapsed below showing the current values. Most people click Create; the rest open the row.
- Bad: a filter panel with 18 filter groups expanded, pushing results below the fold on a laptop. Fix: show the three most-used filters, a "12 more filters" trigger, and active-filter chips above results so applied hidden filters stay visible.

## Sources
- Nielsen, J. (2006). Progressive Disclosure. Nielsen Norman Group: https://www.nngroup.com/articles/progressive-disclosure/
- Carroll, J. M., & Carrithers, C. (1984). Training wheels in a user interface. Communications of the ACM 27(8).
- Tidwell, J., Brewer, C., & Valencia, A. (2020). Designing Interfaces, 3rd ed. O'Reilly. (Patterns for staged and in-place disclosure.)
