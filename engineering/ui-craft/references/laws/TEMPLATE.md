# Law file template

Copy the block below to `references/laws/<group>/<slug>.md`, fill every section, then run `node scripts/build-laws-index.mjs` from the plugin root. The script validates the file (slug, group, sections, links, related and tension slugs) and regenerates [INDEX.md](INDEX.md). Nothing else needs to change: ui-plan and refine-design find laws only through the index. A new group needs one entry in the script's `GROUPS` map.

Write about the **intent** first. An agent that understands *why* a law holds can apply it to a screen this file never imagined, and can tell when the law does not apply. Rules and values come after the intent and serve it.

```markdown
---
name: Human-readable name
slug: kebab-case-slug            # must match the filename
group: perception | attention | memory | decision | interaction | complexity | time | emotion | access
aliases: [other names an agent or user might use]
baseline: false                  # true only for the always-on set listed in INDEX.md
applies_when:                    # concrete screen/user/goal situations; the selection step matches against these
  - ...
skip_when:                       # situations where applying it costs more than it gives
  - ...
tensions:                        # other laws this one pulls against, and how to resolve the pull
  - other-slug: one line on the conflict and which usually wins when
related: [slugs that reinforce this one]
---

# Name

> One-sentence statement of the law in plain words.

## Intent
The human mechanism behind the law (perception, memory, motor control, motivation) and what goes wrong for a person when a design ignores it. Two or three short paragraphs. This is the part that generalises.

## When it matters
How the stakes change with the context brief: audience expertise, frequency of use, device and input, the stakes of the task, the primary goal on the screen.

## When it doesn't
Where following it is wasted effort or actively harmful, and why.

## Apply
Concrete rules with values an agent can write into code. Each rule traces back to the intent.

## Smells
Things an auditor can spot in code, in a screenshot, or by measurement. One line each, phrased as an observation, with the evidence type in brackets: [code], [render], [measure].

## Examples
- Good: a specific UI and why it works.
- Bad: a specific UI, what the person experiences, and the fix.

## Sources
Primary sources first. Laws of UX (lawsofux.com) for the canonical framing where it exists.
```
