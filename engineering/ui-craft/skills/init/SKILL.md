---
name: init
description: Set up ui-craft in a project once — the context brief, feel and tokens in DESIGN.md, an allow list for deliberate brand choices, and a short UI block in CLAUDE.md or AGENTS.md that every agent follows and that switches on the slop guard. Re-run when the brand or audience changes.
disable-model-invocation: true
---

# ui-craft init

Run once per project, and again when the brand, audience or design system changes. Everything else in ui-craft reads what this writes, so the questions are asked here and nowhere else.

Reference: [${CLAUDE_PLUGIN_ROOT}/references/design-md.md](../../references/design-md.md) (discovery, judging brand vs default, the brief, both stops, the DESIGN.md shape, the instructions block) and [${CLAUDE_PLUGIN_ROOT}/references/type.md](../../references/type.md).

## Steps

1. **Find the design source** (design-md.md §1). Note where each part came from: brief, direction, tokens.
2. **Judge it** (§2). List what is brand and what is default. Run `node ${CLAUDE_PLUGIN_ROOT}/skills/refine-design/scripts/measure.mjs <ui source dirs>` and, for every check it reports, decide: brand (goes in the allow list, with the reason) or slop (stays a finding for `refine-design`). Done when every reported check id has a verdict.
3. **Stop 1** (§4): confirm the brief and the feel. **Stop 2** (§5): only for the taste choices a brand doesn't already settle. Ask both in one go when the feel is already known. Use the ask-user tool when you have one.
4. **Write DESIGN.md** in the §6 shape.
   - None exists: create it at the repo root.
   - One exists: show the edits (old → new, why) and apply only what the person approves. Preserve its existing format and front matter; add missing sections (Laws in play, ui-craft allow) rather than restructuring.
   - The design source is another file (e.g. `docs/DESIGN-SYSTEM.md`): write a short `DESIGN.md` that points to it and adds the brief, laws in play and allow list.
   - Laws in play: the baseline plus the laws whose *Use when* in [INDEX.md](../../references/laws/INDEX.md) matches the brief, each with a one-line reason.
5. **Write the instructions block** (§7) into the right file, between the `ui-craft:start`/`ui-craft:end` markers. If the markers exist, replace the block in place. Show the block and the file before writing.
6. **Report**: the files written, the allow list, the laws in play, and that the slop guard is now on for this project. Suggest `/ui-craft:refine-design` for a first full audit if the UI already exists, or `/ui-craft:ui-plan` for the next new screen.

Re-running is safe: steps 1–2 re-read what exists, the stops only ask about what changed or is still open, and the block is updated in place.
