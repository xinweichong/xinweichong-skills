# ui-craft

Frontend design for coding agents, as one loop: **set up once, plan before building, audit after**. Underneath sit 42 UX laws written around their *intent* (why they hold, when they matter, when they don't, concrete rules, and smells an auditor can see) and a detailed catalog of AI-slop tells.

- **`init`**: run once per project. Agrees the context brief, feel and tokens, writes `DESIGN.md` (with an allow list for deliberate brand choices), and adds a short UI block to `CLAUDE.md`/`AGENTS.md` that every agent follows on every turn.
- **`ui-plan`**: before building a new screen, flow or feature. Writes a plan with structure, hierarchy, every state, the laws turned into concrete decisions, components, copy and acceptance checks.
- **`refine-design`**: the audit. Measures, checks the slop catalog, runs fourteen passes ending in a verdict on every law, and writes a proposal of exact, evidence-backed changes. It offers to apply them; you can also take the proposal into your own workflow. `quick` checks only what changed.
- **Slop guard** (Stop hook): in projects set up with `init`, checks the UI lines Claude just changed for firm tells (gradient text, removed focus outlines, `transition-all`, emoji, hype words, off-grid values…) and sends them back before Claude finishes.

## Install

```
/plugin marketplace add xinweichong/xinweichong-skills
/plugin install ui-craft@xinweichong-skills
```

Then, in each project: `/ui-craft:init`.

## Skills

| Skill | Fires | What you get |
|---|---|---|
| `ui-craft:init` | Only when you run it, once per project (again when the brand changes) | `DESIGN.md`, a `ui-craft` block in `CLAUDE.md`/`AGENTS.md`, slop guard switched on |
| `ui-craft:ui-plan` | When you ask to plan or build a new screen, flow or feature; or `/ui-craft:ui-plan` | `docs/ui-craft/plans/<feature>.md`, then a check of its acceptance list after the build |
| `ui-craft:refine-design` | When you ask to audit, unslop, polish or de-AI UI, or share a URL or screenshot to critique; or `/ui-craft:refine-design [quick]` | `docs/ui-craft/<screen>-refine.md` with a verdict for every law, then an offer to apply |

Small edits need no skill: the `init` block keeps the baseline in every agent's context, and the slop guard checks the result.

## How it works

**DESIGN.md is the source of truth.** `init` finds the design source (`DESIGN.md`, `docs/*design*.md`, `PRODUCT.md`, then theme and token files, then the rendered UI). Values someone chose deliberately count as brand and are kept; values nobody chose (starter fonts, stock palettes, slop tells) are proposed for replacement, never swapped silently. Brand choices that look like slop (a signature gradient, an uppercase mono voice) go on DESIGN.md's `ui-craft allow` list, which the audit and the guard both honour. Every full audit checks DESIGN.md itself first: slop in the spec, the allow list (entries need a reason and a scope, and must still match code), drift between documented and real tokens, and gaps the code keeps filling on its own.

**Questions are asked once, in `init`.**

1. Approve the inferred context brief (users, primary job, frequency, device, stakes) and pick a feel from 3–4 options derived from the product.
2. Pick from 2–3 type pairings, accents and densities proposed for that feel, skipping anything a real brand already settles.

`ui-plan` and `refine-design` read the answers and never re-ask.

**Decisions are made on rendered UI.** Wherever a choice is visual, the skills put it on a local review page instead of describing it: `init` shows feel, type, accent and density as specimens set with your product's real content; `ui-plan` shows 2–3 layout options; `refine-design` shows every finding as before and after, rendered by injecting the proposed CSS into the running app, by applying structural changes in a scratch worktree, or as a labelled text diff. You approve, reject or comment per item, and only approved changes are applied. The page is served by `scripts/review.mjs` on your machine; `--bundle` makes a single shareable file when you want to send it to someone. Format and methods: `references/review/README.md`.

**The slop guard only runs where you opted in.** It does nothing unless the project's instructions file carries the `ui-craft` block. It checks lines added since the last commit, blocks once per new finding, and after that shows a warning instead of blocking again.

**Laws are chosen when planning, and all checked when auditing.** Eight laws are always on (accessibility, visual hierarchy, cognitive load, Fitts, Jakob, proximity, similarity, system status). `ui-plan` picks the others that fit through each law's *Use when*, *skip when* and *tensions*; `refine-design` gives every law a verdict so nothing is silently skipped.

**Findings need evidence.** `refine-design` ships a zero-dependency measurement script:

```
node skills/refine-design/scripts/measure.mjs src/            # static scan
node skills/refine-design/scripts/measure.mjs contrast "#85858b" "#141415"
node skills/refine-design/scripts/measure.mjs --url http://localhost:3000 --viewport 375x812 --dark
node skills/refine-design/scripts/measure.mjs --changed       # firm checks on lines added since HEAD (what the guard runs)
node skills/refine-design/scripts/measure.mjs src/ --allow-report  # review DESIGN.md's allow list: reasons, scope, stale entries
```

The static scan reports arbitrary off-grid values, gradients, glows, emoji, hype words, focus outlines removed, looping animation, `div onClick`, and counts of distinct colours, sizes, weights, radii, shadows, fonts and icon sets. The `--url` audit (needs Playwright in the project) adds computed contrast, target sizes, unnamed controls, unlabelled inputs, heading skips and horizontal overflow. Screenshots use the Playwright CLI (`npx playwright screenshot`).

## Requirements

- Node 18+ for the scripts
- Optional: Playwright (`npm i -D playwright && npx playwright install chromium`) for rendered audits and screenshots

## Layout

```
ui-craft/
├── references/
│   ├── laws/            # 42 law files in 9 groups, TEMPLATE.md, generated INDEX.md
│   ├── design-md.md     # DESIGN.md discovery, brief, stops, shape, allow list, instructions block
│   ├── proposal-format.md
│   ├── review/          # review.html (decision page), data format, example
│   ├── type.md          # type pairings and overused faces
│   └── SOURCES.md       # upstream sources and versions reviewed
├── hooks/hooks.json     # Stop hook → scripts/slop-guard.mjs
├── scripts/
│   ├── build-laws-index.mjs   # validates law files, regenerates INDEX.md
│   ├── slop-guard.mjs         # the Stop hook; no-op unless the project ran init
│   ├── review.mjs             # serves a review page locally, saves decisions, --bundle to share
│   └── preview.mjs            # before/after screenshots, CSS injection, element clips
└── skills/
    ├── init/
    ├── ui-plan/
    └── refine-design/   # SKILL.md, references (signs, passes, tokens, visuals), scripts/measure.mjs
```

### Adding a law

Copy `references/laws/TEMPLATE.md` to `references/laws/<group>/<slug>.md`, fill it in, and run `node scripts/build-laws-index.mjs`. The script validates slugs, sections and cross-links, then regenerates the index that `ui-plan` and `refine-design` read.

### Keeping it current

The marketplace repo has a maintainer-only skill, `/update-ui-craft`. It diffs each upstream source since the version recorded in `references/SOURCES.md`, proposes updates, and applies them when you confirm. Its `discover` mode searches for new slop tells, laws and overused typefaces.

## Credits

- **refine-design** is adapted from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: audit-first flow, extended catalog, taste rules made overridable defaults, four added passes, law citations, a measurement script; story video, image generation, effects and RTL guides removed.
- Additional slop signs are described in our own words, drawing on ideas from [impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0), Anthropic's [frontend-design skill](https://github.com/anthropics/skills) and Vercel's [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines). No text from these is copied.
- Law names and framing follow [Laws of UX](https://lawsofux.com) by Jon Yablonski, Nielsen Norman Group's heuristics, Don Norman's *The Design of Everyday Things* and [WCAG 2.2](https://www.w3.org/TR/WCAG22/). Each law file cites its primary sources.

## License

MIT for ui-craft's own material. Files adapted from unslop (`skills/refine-design/SKILL.md` and `references/signs.md`, `passes.md`, `tokens.md`, `visuals.md`) remain under CC BY 4.0 and keep their credit lines.
