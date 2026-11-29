---
name: refine-design
description: The ui-craft audit. Checks existing frontend UI for AI-slop tells, accessibility, states, forms, responsiveness and every UX law, then proposes evidence-backed fixes and offers to apply them. Use when the user asks to audit, review, unslop, refine, polish, de-AI or redesign UI, says it looks AI-generated, generic or templated, or shares a URL or screenshot to critique. Pass "quick" for a fast check of changed UI.
license: CC-BY-4.0 (adapted from unslop by Damir Sokolovsky); additions MIT
---

# Refine design

Vibecoded UI fails in predictable ways: everything glows, labels carry emoji, spacing is whatever was typed that day, the copy shouts, and only the ideal state was ever drawn. This skill finds those signs and the usability gaps behind them with **evidence**, checks the screen against every UX law, and writes a proposal of exact changes. It is an **audit first**: it changes code only after the person says to.

Slop and craft differ in where the richness goes. Slop spreads colour and effects over the chrome. Craft keeps the chrome quiet and puts the richness into one or two moments of real content. A clean screen that could belong to any product is the next template, so every proposal ends with a screen only this product could have.

References:

- [references/signs.md](references/signs.md): the slop catalog (sign → fix, detection, law)
- [references/passes.md](references/passes.md): the fourteen passes (14 is the laws pass), firm rules vs defaults, final checklist
- [references/tokens.md](references/tokens.md): example token sets (examples, not defaults)
- [references/visuals.md](references/visuals.md): proposing visuals and image prompts
- [${CLAUDE_PLUGIN_ROOT}/references/design-md.md](../../references/design-md.md): reading DESIGN.md and its allow list; §8 when it's missing
- [${CLAUDE_PLUGIN_ROOT}/references/type.md](../../references/type.md): type pairings and overused faces
- [${CLAUDE_PLUGIN_ROOT}/references/laws/INDEX.md](../../references/laws/INDEX.md): the laws every finding cites
- [${CLAUDE_PLUGIN_ROOT}/references/proposal-format.md](../../references/proposal-format.md): the output file
- [${CLAUDE_PLUGIN_ROOT}/references/review/README.md](../../references/review/README.md): the before/after approval page

## Depth

- **Full** (default): every step below. This is the complete audit, including a verdict on every law in the index.
- **Quick** (`/ui-craft:refine-design quick`, or "quick check"): for work in progress. Scope is what changed (`git diff` against the base branch, plus untracked UI files) unless a screen is named. Run steps 1–2, the allow-list review from step 3, step 4, and passes 10 (states) and 11 (accessibility) only, check the acceptance list of any matching plan, and report findings in chat; write a proposal file only if asked. Say at the top which steps were skipped.

## Run it

Use the ask-user tool for every stop when you have one; otherwise ask in plain text and wait. Skip a stop only when the person already said to just do it.

0. **Read the project.** Open `DESIGN.md` and its `ui-craft allow` list (if missing, follow design-md.md §8: mention `/ui-craft:init` once and infer). Look for plans in `docs/ui-craft/plans/` that cover this screen; their acceptance checks join the audit.

1. **Look at the screen.** Find what you have to work with:
   - *Code*: find the files that render the screen. If the app can run, start the dev server from `package.json` scripts and screenshot it.
   - *URL only*: screenshot it. With no source, the result is a **proposal only**; say so at the start.
   - *Screenshot only*: read the image. Also proposal only.

   Screenshots: `npx playwright screenshot --full-page --viewport-size=<w>,<h> [--color-scheme=dark] <url> docs/ui-craft/shots/<screen>-<w>-<theme>.png` at 1280×800 first, then 375×812, 768×1024 and 1920×1080 for pass 13. Render at most three rounds in a run.
   - *Signed-in apps*: never use real accounts or production data. Look for the project's own seeded test server first (e2e/journey config `webServer`, `scripts/*server*`, a demo or fixture mode) and run it with its data directory in a scratch location. Sign in once with a small Playwright script, save `storageState` to a file, and reuse it for screenshots and `measure.mjs --storage-state`.
   - *Before starting a server*, check for one already running (`lsof -iTCP -sTCP:LISTEN`, framework lock files such as `.next/dev`) and use it; never stop the user's server.
   - *Hosted surfaces* (Telegram Mini Apps, Slack/Discord apps, embedded iframes, browser extensions): the page needs its host. Stub the host object with `addInitScript`, intercept the host SDK script so it can't overwrite the stub, mock the page's API with `page.route`, and render each host theme the user will see (e.g. no theme, the host's light and dark theme params). Build fixtures from the project's response types and server view builders, not from imagination.
   - *Canvas, WebGL and SVG worlds*: text and marks painted into a canvas are invisible to the DOM audit. Judge them from screenshots, and check that every piece of information in the canvas also exists as real, accessible DOM text.
   - *Dev overlays* (framework badges, error overlays, toolbars) are not part of the design; hide them before screenshots or ignore them in findings.
   - *Charts and animated screens*: take viewport screenshots (no `--full-page`) after a ~3s wait. Full-page capture resizes the page and chart libraries re-animate from zero, so charts look empty. Before reporting a missing chart, count its marks in the DOM.
   - Fixed bars (tab bars, sticky headers) overlap content in full-page captures; judge overlap from viewport screenshots only.
2. **Measure.** Run `node ${CLAUDE_PLUGIN_ROOT}/skills/refine-design/scripts/measure.mjs <paths of the screen's source>` (it skips tests, minified and generated code) for the static scan (arbitrary values, gradients, glows, emoji, hype, distinct-value counts, fonts, icon sets). When a URL is available, add `--url <url>` (and `--viewport 375x812`, `--dark`) for computed contrast, target sizes, names, labels and overflow; add `--playwright-from <dir>` when Playwright lives in another project; it skips itself when no Playwright is found. Text over images, gradients or canvases is listed for a manual check on the screenshot, not scored. `measure.mjs contrast <fg> <bg>` checks any pair. These numbers are your evidence.
3. **Audit the design source.** Before trusting DESIGN.md, check it as design-md.md §9 says: slop in the spec, the allow list (`measure.mjs <ui source dirs> --allow-report`), drift between documented and real tokens with every documented contrast pair measured, a stale brief or laws, and gaps the code keeps filling on its own. Done when each of the five has a verdict; problems go to *Suggested DESIGN.md edits*.
4. **Audit.** Go through every section of signs.md and record each sign present with its evidence and location. Anything on DESIGN.md's allow list, used where the entry says, is brand, not a sign. Done when every section has been checked against the screen and the measure output.
5. **Judge the scale.** Read the audit honestly:
   - *Heavy*: signs across colour, type, icons and copy. Full run.
   - *Light*: mostly designed, a few signs. Polish mode: fix what the audit found, take the direction from the existing brand, and put bigger ideas under Open questions.
   - *None*: say so, suggest at most three refinements with exact values, and stop unless asked for more.
6. **Direction.** Take the five Direction lines (Product, Character, World, Moments, Signature) from DESIGN.md. Without DESIGN.md, infer them and mark them inferred. Taste changes that DESIGN.md doesn't settle (a new type pairing, a new accent) become proposals with 2–3 options in the proposal file, not questions here; `/ui-craft:init` is where those get decided.
7. **Fourteen passes.** Work through passes.md in order, each across the whole screen. For every pass, open the law files it names and check the screen against each one's **Smells**. Each finding gets a severity (P0–P3), evidence, the exact new value, the law it serves, and the sign it fixes. Record whether you followed a *default* or the project overrode it. Done when all fourteen passes have been run, pass 14 has a verdict for every law in the index, and passes.md's checklist holds.
8. **Write the proposal** to `docs/ui-craft/<screen>-refine.md` in the proposal format, including the full law verdict table, *What already works*, plan acceptance checks that failed, *Suggested DESIGN.md edits* from step 3 (with severity and evidence), *Image prompts* when a visual slot is proposed, and *Open questions* for unverified claims.
9. **Offer to apply.** Give the counts by severity and the top P0/P1 items in chat. Then build the approval page (`kind: "changes"`): one item per finding, ordered by severity, with a before and an after framed on the same area (`preview.mjs --clip`). Render each after the cheapest honest way: `css-injection` for anything expressible as CSS, `worktree` for structural changes, `text-diff` for copy and behaviour. Without a running app, use the audit's screenshots for before and say the after isn't rendered. Open it, wait for `decision.json`, and apply only approved items; a rejection whose note says the choice is deliberate becomes a proposed `ui-craft allow` entry. When the person prefers chat, ask instead: apply all, apply P0–P1 only, or leave it for their own workflow. When applying: work pass by pass in the project's own stack and components, tick each checkbox as it lands, apply approved DESIGN.md edits, re-render and re-measure once, and report what remains.

## Keep

- The product's features, content and section order. Placeholder content that means nothing may become content that does.
- The product name and any real logo. A slop logo (sparkle tile, glossy orb) is redrawn flat: the wordmark in the new type, or one solid glyph from the product's idea.
- Real brand colours, typefaces and voice. They become the accent, the type and the copy rules.
- Facts. Every claim, number and feature in the proposal already exists on the page or was confirmed by the person.

Removed decoration is replaced by quiet space or by the product's own content, never by the next trend (glass, grain, neon, bento, cream-and-serif).

---

Adapted from **unslop** by Damir Sokolovsky ([@heydamir](https://x.com/heydamir), https://github.com/heydamir/unslop), licensed CC BY 4.0. Changes: renamed; audit-first with apply on confirmation; slop catalog extended; taste rules demoted to project-overridable defaults; four passes added (states, accessibility, forms, responsive/theme); findings tied to UX law files; measurement script added; story video, image generation, effects and RTL references removed. Keep this credit in copies and adaptations.
