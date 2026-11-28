# Sources

Upstream material ui-craft adapts or draws ideas from, with the version last reviewed. The maintainer skill (`.claude/skills/update-ui-craft/` in the marketplace repo) diffs each source from the recorded version, proposes updates, and rewrites this table after they're applied.

| id | Source | Kind | Licence | Reviewed at | Reviewed on | Feeds |
|---|---|---|---|---|---|---|
| unslop | https://github.com/heydamir/unslop (`skills/unslop/`) | repo | CC BY 4.0, adapted with credit | `620163eedb35` | 2026-11-28 | skills/refine-design/SKILL.md, references/signs.md, passes.md (1–9), tokens.md, visuals.md |
| impeccable | https://github.com/pbakaus/impeccable (`.claude/skills/impeccable/reference/`, antipattern catalog) | repo | Apache-2.0, ideas only, no text copied | `2fc5e1459efb` | 2026-11-28 | signs.md: too-safe tasteful, structure tics, craft floor, copy tics; type.md overused list |
| anthropic-frontend-design | https://github.com/anthropics/skills (`skills/frontend-design/`) | repo | see repo LICENSE, ideas only | `41bbe19d1a1a` | 2026-11-28 | signs.md: too-safe tasteful, separator tics, eyebrows, numbered sections, label drift |
| vercel-wig | https://github.com/vercel-labs/web-interface-guidelines | repo | MIT, ideas only | `434b7f913646` | 2026-11-28 | passes.md 10–13; laws: postels-law, system-status, doherty-threshold, error-prevention-recovery |
| lawsofux | https://lawsofux.com | site | ideas and canonical names, our own wording | n/a | 2026-11-28 | references/laws/* |
| wcag22 | https://www.w3.org/TR/WCAG22/ | spec | W3C, cited | W3C Recommendation 2023-10-05 | 2026-11-28 | laws/access/accessibility-pour.md, passes.md 11 |
| nngroup | https://www.nngroup.com/articles/ | site | cited | n/a | 2026-11-28 | laws (heuristics, scanning, response times, error messages) |

## Discover-mode watchlist

Places to search for new slop tells, laws or guidance not yet covered:

- New "AI slop UI" / "vibecoded design tells" write-ups and threads (the unslop author's Unslopping series on X)
- Releases of design-review skills and agent design guides (impeccable, Anthropic skills, Vercel guidelines)
- Laws of UX additions; Nielsen Norman Group research articles
- WCAG 3.0 progress (W3C working drafts)
- Typeface trends: faces becoming defaults in generated UI (update type.md's overused list)
