---
name: update-ui-craft
description: Maintainer tool for the ui-craft plugin. Update mode diffs upstream sources since the last review; discover mode searches for new slop tells and UX laws. Proposes changes, applies on confirmation, bumps the version.
disable-model-invocation: true
---

# Update ui-craft

Keeps `engineering/ui-craft` current with its upstream sources. Run from the marketplace repo root. Invoke as `/update-ui-craft` (update mode) or `/update-ui-craft discover` (discover mode); both can run in one session.

The ledger is `engineering/ui-craft/references/SOURCES.md`: one row per source with the version last reviewed and the files it feeds.

## Update mode

1. **Read the ledger.** For each row, note the id, URL, path, reviewed version and the files it feeds.
2. **Fetch what changed**, one source at a time:
   - Repos: `gh api repos/<owner>/<repo>/compare/<reviewed-sha>...HEAD --jq '.files[] | select(.filename | startswith("<path>")) | .filename'` to list changed files under the tracked path, then read each changed file at HEAD (`gh api repos/<owner>/<repo>/contents/<file> -H 'Accept: application/vnd.github.raw'`) and the diff (`... compare ... --jq '.files[] | select(.filename=="<file>") | .patch'`).
   - Sites and specs: fetch the page and compare against what our files currently say (new laws on Laws of UX, a new WCAG version, a changed article).
   Done when every row has either "no change" or a list of changed items.
3. **Map each change** to the ui-craft files it affects (the ledger's *Feeds* column, plus a grep for the topic). Ignore changes outside ui-craft's scope (unslop's story video, image generation, RTL; impeccable's CLI internals).
4. **Write the proposal** to `engineering/ui-craft/UPDATE-<YYYY-MM-DD>.md` (scratch, not committed), one checkbox per change: source and link, what changed upstream, the exact edit to our file, and the licence handling.
   - unslop (CC BY 4.0): adaptation allowed; keep the credit lines.
   - Everything else: **ideas only**. Describe in our own words; never paste their text. Apache-2.0 text copied verbatim would require a NOTICE file, so don't copy it.
5. **Stop and ask** which items to apply.
6. **Apply** the approved items. Then:
   - `node engineering/ui-craft/scripts/build-laws-index.mjs` when any law file changed (it validates and regenerates INDEX.md)
   - re-run `node engineering/ui-craft/skills/refine-design/scripts/measure.mjs` on a small fixture if signs or the script changed
   - update each touched row in SOURCES.md: new version and today's date
   - bump `version` in `engineering/ui-craft/.claude-plugin/plugin.json`: patch for wording and new signs, minor for new laws, passes or script features, major for changed skill behaviour
   - delete the UPDATE file
7. **Report** what changed and suggest a commit message in the repo's style (`ui-craft X.Y.Z: <summary>`). Commit only if asked.

## Discover mode

1. **Search** the ledger's discover watchlist and the web for, since the latest *Reviewed on* date:
   - new AI-slop UI tells (visual, copy, motion, structure, "too-safe" second-generation looks)
   - UX laws or heuristics with solid sources that are missing from `references/laws/INDEX.md`
   - typefaces that have become defaults in generated UI (for `references/type.md`'s overused list)
   - accessibility guidance changes (WCAG versions, new success criteria)
2. **Filter.** Keep items that are actionable and evidenced by at least two independent sources, or one primary source (spec, research paper, the original author). Drop anything already covered; check signs.md and the law index first.
3. **Propose** in the same UPDATE file format, with sources. A new law is proposed as a filled TEMPLATE.md draft; a new sign as one catalog line with detection and law; a new tracked source as a SOURCES.md row.
4. **Stop and ask**, then apply as in update-mode step 6.
