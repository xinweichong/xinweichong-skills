# Review pages

Visual decisions are made on rendered UI, not on descriptions. All three skills show their decisions on one page, `review.html`, driven by a `data.json` the agent writes, and read the person's answers back from `decision.json`.

## Run one

1. Write `docs/ui-craft/reviews/<id>/data.json` (format below) and put its images beside it.
2. Start the server in the background: `node ${CLAUDE_PLUGIN_ROOT}/scripts/review.mjs docs/ui-craft/reviews/<id> --once --open`. It prints the URL; give it to the person too, in case the browser didn't open.
3. Wait. With `--once` the server exits when the person sends their decisions, which is the signal to continue. Read `docs/ui-craft/reviews/<id>/decision.json`.
4. If the person replies in chat instead, or pastes decisions copied from the page, use those.

Local by default: nothing leaves the machine. To share (a teammate, a phone), and only when the person asks: `node review.mjs <dir> --bundle <out>.html` writes one self-contained file with the images inlined, which can be published as an Artifact. A bundled copy can't post back; the person copies the decisions from it into the chat.

## Rendering methods

Every before, after and option says how it was made, so a mock-up never passes as the real thing.

| `method` | How | Use for |
|---|---|---|
| `screenshot` | `scripts/preview.mjs --url … --out <prefix>` (writes `<prefix>-before.png`) | the app as it is |
| `css-injection` | `preview.mjs … --css proposed.css` writes `-before` and `-after` in one pass | colour, spacing, type, radius, contrast, motion removal: anything expressible as CSS on the live page |
| `worktree` | `git worktree add <scratch> HEAD`, apply the change there, run the app on another port, then `preview.mjs` against it; remove the worktree afterwards | structural changes: layout, new or removed elements, new states |
| `html-mock` | a small HTML snippet built from the project's tokens, shown in a sandboxed frame | options that don't exist yet: feel and type specimens, layout alternatives |
| `text-diff` | the old and new text | copy-only and behaviour changes that can't be seen |

`preview.mjs` takes the same signed-in and hosted-surface options as the audit (`--storage-state`, `--init-script`, `--dark`, `--viewport`), hides framework dev overlays, and `--clip <selector>` frames the same area in before and after, grown to at least `--min` (default 360×200) so small controls arrive with their surroundings. Screenshots are captured at 2× and shown at their real size.

## data.json

```jsonc
{
  "id": "2026-11-28-refine",           // also the folder name
  "kind": "changes",                    // "changes" (approve per item) or "choices" (pick one per question)
  "title": "cashe app: proposed changes",
  "project": "cashe · refine-design audit",
  "created": "2026-11-28",
  "intro": "One or two sentences on what to do here.",
  "notice": "Optional warning, e.g. 'Rendered against invented data.'",

  // kind: "changes"
  "changes": [{
    "id": "p0-legend-ink", "severity": "P0", "pass": "Colour · Accessibility",
    "title": "…", "evidence": "…", "change": "…", "law": "accessibility-pour", "sign": "…",
    "before": { "type": "image", "src": "p0-before.png", "method": "screenshot", "alt": "…" },
    "after":  { "type": "image", "src": "p0-after.png",  "method": "css-injection", "alt": "…" }
  }],

  // kind: "choices"
  "questions": [{
    "id": "type", "title": "Typeface pairing", "why": "Why this choice matters for this product.",
    "options": [{
      "id": "plex", "label": "IBM Plex Sans + Plex Mono", "summary": "…",
      "recommended": true, "reason": "Why it's recommended.",
      "render": { "type": "html", "method": "html-mock", "height": 170, "html": "<div>…</div>" }
    }]
  }]
}
```

A view (`before`, `after`, `render`) is `{ "type": "image", "src", "alt", "scale"? }`, `{ "type": "html", "html", "height"? }` (rendered in a sandboxed frame with no scripts), or `{ "type": "text", "text" }`, each with a `method`.

## decision.json

```json
{ "id": "…", "kind": "changes", "submittedAt": "…",
  "decisions": { "p0-legend-ink": { "decision": "approve", "note": null },
                 "p2-toggle-teal": { "decision": "reject", "note": "Keep it; it's deliberate." } } }
```

For `choices`, each entry is `{ "choice": "<option id>" | null, "note": … }`. Treat notes as instructions from the person about that item: a rejection with a reason may belong in DESIGN.md's allow list; a choice with a note may ask for a mix.

## The page

A contents sidebar groups items by severity (Must fix, Should fix, Polish) with a live status dot each; every card leads with the proposed change, then the stage, then the decision, then the evidence. The stage's canvas (Light, Neutral, Dark) is the reader's choice and is remembered, so light and dark screenshots both stay legible; Before and After show one screenshot at a time in the same place, for subtle changes (`f` switches on the card in view); clicking a screenshot opens it full size. Keys: `j`/`k` move, `a`/`r`/`l` decide, `f` switches before and after, `1`–`9` pick an option.

## Writing a good review page

- One decision per item. Split compound changes so each can be approved alone.
- Order by severity (changes) or by dependency (choices: feel before type before accent).
- Mark at most one option recommended, with the reason in the person's own terms (their brief, their character words).
- Use the product's real content in every render; never lorem ipsum.
- Frame before and after on the same area at the same size (`--clip`), and say when an "after" is a mock-up rather than the real app.
