---
name: design-laws
description: UX laws applied while building or changing frontend UI — pages, components, forms, flows, layouts, dashboards. Use whenever you are about to create or modify user-facing UI, and when the user asks for a usability review, UX audit, or which design laws apply to a screen. For AI-looking visual polish use refine-design instead.
---

# Design laws

A library of 42 UX laws (Gestalt grouping, attention, memory, decision, motor control, complexity, time, emotion, accessibility), each written around its **intent**: the human mechanism, when it matters, when it doesn't, concrete rules, and smells an auditor can see. The laws are tools, not a checklist. Pick the ones this screen's people and goals actually need.

Everything lives in the plugin's shared references:

- [${CLAUDE_PLUGIN_ROOT}/references/laws/INDEX.md](../../references/laws/INDEX.md): every law, one line, *Use when*, and the always-on baseline
- [${CLAUDE_PLUGIN_ROOT}/references/design-md.md](../../references/design-md.md): finding or creating `DESIGN.md`, the context brief, the two stops
- [${CLAUDE_PLUGIN_ROOT}/references/proposal-format.md](../../references/proposal-format.md): the audit file format

## Pick the mode

- **Audit mode**: the user invoked `/ui-craft:design-laws`, or asked for a usability review, UX audit or law check of existing UI or a plan.
- **Building mode**: anything else, i.e. you are about to build or change UI as part of a task.

## Building mode

A light ritual around the build. It should add minutes, not a meeting.

1. **Size the change.** Read `DESIGN.md` if it exists. Then follow design-md.md §7:
   - *Small edit* to an existing screen: take tokens and patterns from the code around the change. No questions.
   - *New screen, flow or project* without `DESIGN.md`: offer once to create one (stops 1 and 2). If declined, infer and carry on.
2. **Brief.** Note the context brief fields from `DESIGN.md` or inferred from the request and code: users and expertise, primary job, frequency, device, stakes. Done when each field has a value, even if inferred.
3. **Choose the laws.** Open INDEX.md. The baseline always applies. Match the brief against every other law's *Use when* and pick those that fit this screen, typically two to six. Open each picked file and read **Apply**, `skip_when` and `tensions`. Done when you can state each picked law and why in one line, e.g. "hicks-law: the toolbar has 11 actions and users are occasional".
4. **Build**, applying the picked laws' rules and the project's tokens.
5. **Light review.** Walk the **Smells** of the baseline and picked laws against what you built and fix each hit. Done when every smell in those files is either absent or fixed.
6. **Report** in two to five lines: laws applied, smells caught and fixed, any tension you resolved and which way.

## Audit mode

A full usability audit. Use the ask-user tool for every stop when you have one; otherwise ask in plain text and wait.

1. **Scope.** Identify the screens or flow and the files that render them. When the app can run, take screenshots so you judge what people see: start the dev server from `package.json` scripts, then `npx playwright screenshot --full-page --viewport-size=1280,800 <url> docs/ui-craft/shots/<screen>-1280.png` (add 375×812 for mobile; `--color-scheme=dark` if the app has a dark theme). For signed-in apps, hosted surfaces (Telegram Mini Apps, embeds), canvas worlds and chart screens, follow the rendering notes in refine-design's step 1 (`${CLAUDE_PLUGIN_ROOT}/skills/refine-design/SKILL.md`). A plan or spec with no UI yet is reviewed as written.
2. **Brief and DESIGN.md.** Follow design-md.md §1–4: find the design source, infer the brief, and get it approved at stop 1. Run stop 2 only when `DESIGN.md` doesn't exist and the person accepts creating it.
3. **Screen every law.** Go through INDEX.md top to bottom and give every law a verdict: *baseline*, *relevant* (with the brief detail that makes it relevant) or *not relevant* (with the reason). Done when all laws in the index have a verdict.
4. **Check the relevant laws.** For each baseline and relevant law, open its file and test the screen against every **Smell**, collecting evidence: a `file:line`, a measured value (`node ${CLAUDE_PLUGIN_ROOT}/skills/refine-design/scripts/measure.mjs` gives contrast, target sizes, labels, counts), or a named screenshot region. Where two laws pull against each other, use the file's `tensions` to decide and say which won.
5. **Write the proposal** to `docs/ui-craft/<screen>-laws.md` in the proposal format: severity, evidence, exact change, law link, plus *What already works*. Done when every finding has evidence and an exact change.
6. **Offer to apply.** Give the counts by severity and the top P0/P1 items in chat, then ask: apply all, apply P0–P1 only, or leave it for the user's own workflow. When applying, work in severity order, tick each checkbox as it lands, re-run the relevant checks once, and report anything left open.

## Adding laws

Laws are files, not code. To add one: copy [TEMPLATE.md](../../references/laws/TEMPLATE.md), fill it, run `node ${CLAUDE_PLUGIN_ROOT}/scripts/build-laws-index.mjs`. Both modes pick it up through the index.
