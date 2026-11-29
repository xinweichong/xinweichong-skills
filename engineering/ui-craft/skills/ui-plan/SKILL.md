---
name: ui-plan
description: Plans a new frontend screen, flow or feature before it is built — structure, hierarchy, every state, UX laws turned into concrete decisions, components and copy, plus acceptance checks — and writes it to docs/ui-craft/plans/. Use when asked to plan, design or build a new page, screen, flow, dashboard, form or multi-step feature. Small edits to existing UI don't need it.
---

# UI plan

Turns a feature request into a UI plan an agent or a person can build from, with the UX laws applied as **decisions** ("one primary action: Create invoice; export and share move to the overflow menu"), not as citations. The plan ends with acceptance checks, which are checked after the build and which `refine-design` uses when it audits the result.

References:

- [${CLAUDE_PLUGIN_ROOT}/references/laws/INDEX.md](../../references/laws/INDEX.md): every law, *Use when*, and the baseline
- [${CLAUDE_PLUGIN_ROOT}/references/design-md.md](../../references/design-md.md): reading DESIGN.md; §8 when it's missing
- [${CLAUDE_PLUGIN_ROOT}/references/review/README.md](../../references/review/README.md): rendered decision pages

## Steps

1. **Read the project.** Open `DESIGN.md` (if missing, follow design-md.md §8: mention `/ui-craft:init` once, then infer). Find the screens closest to this feature and the components, tokens and patterns they use; the plan reuses them so the product stays consistent with itself.
2. **Understand the feature.** From the request, routes, data models and API shapes: what the person on this screen is trying to get done, what data it shows, what actions it offers, who sees it (roles, permissions), how often, on which devices, and what a mistake costs. Done when you can state the screen's one primary job in a sentence.
3. **Choose the laws.** The baseline always applies. Match the feature against every other law's *Use when* in INDEX.md and pick those that fit, typically three to eight. Open each picked file and read **Intent**, **Apply**, `skip_when` and `tensions`.
4. **Write the plan** to `docs/ui-craft/plans/<feature>.md`:

   ```markdown
   # <Feature>: UI plan — YYYY-MM-DD

   ## Job
   Who, the one primary job, frequency, device, stakes.

   ## Structure
   Each screen or step: primary content, the primary action, secondary actions, what is disclosed later and behind what trigger.

   ## Hierarchy
   Reading order and what is largest, loudest and first on each screen.

   ## States
   For every component that loads data or acts: loading, empty (first use and filtered), error, partial or sparse, dense, long content, disabled, each role or permission. One line each on what it shows.

   ## Laws as decisions
   - <slug>: the concrete decision it drives on this screen.
   - Tensions: <slug> vs <slug>: which won and why.

   ## Components and tokens
   Existing components to compose, tokens to use, anything new and why it can't reuse.

   ## Copy
   Page title, button labels (outcome verbs), empty and error text, confirmation text.

   ## Acceptance checks
   - [ ] One per picked law and per state: the observable thing to verify after the build (from each law's Smells and the States list).

   ## Open questions
   ```

   Done when every picked law has at least one decision, every data component has every state, and every decision has an acceptance check.
5. **Confirm.** Summarise the plan in chat (job, structure, the key decisions, open questions) and ask for changes before building. Where a decision is visual and has real alternatives (layout, density, how a list or chart is shown, where the primary action sits), render 2–3 options on a review page (`kind: "choices"`) as `html-mock`s built from the project's tokens and components with real content, or as small prototypes in a scratch worktree, and let the person pick. Record the choices in the plan. Skip the wait when the person already said to just build it.
6. **Build** from the plan when asked to, using the project's own components and tokens.
7. **Check.** Walk the acceptance checks against what was built, tick the ones that hold and fix the ones that don't. Report in a few lines what passed, what was fixed and what's still open. For a deeper review, suggest `/ui-craft:refine-design`.

## Adding laws

Laws are files, not code. Copy [TEMPLATE.md](../../references/laws/TEMPLATE.md), fill it, and run `node ${CLAUDE_PLUGIN_ROOT}/scripts/build-laws-index.mjs`. Planning and auditing pick it up through the index.
