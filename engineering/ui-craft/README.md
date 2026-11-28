# ui-craft

Frontend design for coding agents, in two parts:

- **`design-laws`**: 42 UX laws written around their *intent* (why they hold, when they matter, when they don't, concrete rules, and smells an auditor can see). When an agent builds or changes UI, it picks the laws that fit the users and the goal, builds with them, and reviews against their smells. Invoked by hand, it runs a full usability audit.
- **`refine-design`**: an audit for AI-slop tells and usability gaps in an existing screen. It measures, checks a detailed slop catalog, agrees a direction with you, runs thirteen passes, and writes a proposal of exact, evidence-backed changes, each tied to the law it serves. It offers to apply the proposal; you can also take it into your own workflow.

Both read the project's design intent from `DESIGN.md` and existing tokens, never from a house style.

## Install

```
/plugin marketplace add xinweichong/xinweichong-skills
/plugin install ui-craft@xinweichong-skills
```

## Skills

| Skill | Fires | What you get |
|---|---|---|
| `ui-craft:design-laws` | Automatically when an agent builds or changes UI; manually with `/ui-craft:design-laws` for an audit | While building: a short note of the laws applied and smells fixed. As an audit: `docs/ui-craft/<screen>-laws.md` |
| `ui-craft:refine-design` | When you ask to unslop, refine, polish or de-AI a screen, or share a URL or screenshot to critique; manually with `/ui-craft:refine-design` | `docs/ui-craft/<screen>-refine.md`, then an offer to apply |

## How it works

**DESIGN.md is the source of truth.** The skills look for `DESIGN.md`, then theme and token files (Tailwind `@theme`, CSS variables, theme objects), then the rendered UI. Values someone chose deliberately count as brand and are kept. Values nobody chose (starter fonts, stock palettes, slop tells) are proposed for replacement, never swapped silently. If `DESIGN.md` itself specifies slop, the proposal includes suggested edits to it.

**Two stops, at most.** For a manual run, or a new screen without `DESIGN.md`:

1. Approve the inferred context brief (users, primary job, frequency, device, stakes) and pick a feel from 3–4 options derived from the product.
2. Pick from 2–3 type pairings, accents and densities proposed for that feel.

The answers are written to `DESIGN.md` so later runs skip the questions. Small edits never stop to ask.

**Laws are chosen, not blanketed.** Eight laws are always on (accessibility, visual hierarchy, cognitive load, Fitts, Jakob, proximity, similarity, system status). Others are matched to the brief through each law's *Use when*, *skip when* and *tensions*.

**Findings need evidence.** `refine-design` ships a zero-dependency measurement script:

```
node skills/refine-design/scripts/measure.mjs src/            # static scan
node skills/refine-design/scripts/measure.mjs contrast "#85858b" "#141415"
node skills/refine-design/scripts/measure.mjs --url http://localhost:3000 --viewport 375x812 --dark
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
│   ├── design-md.md     # DESIGN.md discovery, brief, stops, format
│   ├── proposal-format.md
│   ├── type.md          # type pairings and overused faces
│   └── SOURCES.md       # upstream sources and versions reviewed
├── scripts/build-laws-index.mjs   # validates law files, regenerates INDEX.md
└── skills/
    ├── design-laws/
    └── refine-design/   # SKILL.md, references (signs, passes, tokens, visuals), scripts/measure.mjs
```

### Adding a law

Copy `references/laws/TEMPLATE.md` to `references/laws/<group>/<slug>.md`, fill it in, and run `node scripts/build-laws-index.mjs`. The script validates slugs, sections and cross-links, then regenerates the index both skills read.

### Keeping it current

The marketplace repo has a maintainer-only skill, `/update-ui-craft`. It diffs each upstream source since the version recorded in `references/SOURCES.md`, proposes updates, and applies them when you confirm. Its `discover` mode searches for new slop tells, laws and overused typefaces.

## Credits

- **refine-design** is adapted from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: audit-first flow, extended catalog, taste rules made overridable defaults, four added passes, law citations, a measurement script; story video, image generation, effects and RTL guides removed.
- Additional slop signs are described in our own words, drawing on ideas from [impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0), Anthropic's [frontend-design skill](https://github.com/anthropics/skills) and Vercel's [Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines). No text from these is copied.
- Law names and framing follow [Laws of UX](https://lawsofux.com) by Jon Yablonski, Nielsen Norman Group's heuristics, Don Norman's *The Design of Everyday Things* and [WCAG 2.2](https://www.w3.org/TR/WCAG22/). Each law file cites its primary sources.

## License

MIT for ui-craft's own material. Files adapted from unslop (`skills/refine-design/SKILL.md` and `references/signs.md`, `passes.md`, `tokens.md`, `visuals.md`) remain under CC BY 4.0 and keep their credit lines.
