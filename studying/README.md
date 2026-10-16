# studying

A Claude Code plugin for the full lifecycle of lecture notes: turning notes or raw slide decks into dense exam cheatsheets, fitting those cheatsheets to a page budget, fact-checking them against the source slides, cross-linking a growing Obsidian note, explaining a dense lecture deck in depth, and pulling Canvas deadlines into a reminders app.

Nothing here is course-specific — every skill operates on whatever markdown notes, PDFs, or `.tex` files you point it at, using generic folder conventions (`Lectures/`, `cheatsheets/`, `explanations/`) rather than any particular school or course.

## Skills

| Skill | What it does | Needs initialization? |
|---|---|---|
| [`to-cheatsheet`](./skills/to-cheatsheet) | Converts one markdown notes file into a dense 4-column LaTeX cheatsheet PDF. | A LaTeX install (see below). |
| [`slides-to-cheatsheet`](./skills/slides-to-cheatsheet) | Same, but starting directly from a lecture slide PDF with no notes file yet. | Same as above. |
| [`condense-cheatsheet`](./skills/condense-cheatsheet) | Shrinks an existing cheatsheet to a hard page limit without touching font size or margins. | LaTeX + `pdfplumber` (see below). |
| [`verify-notes`](./skills/verify-notes) | Read-only fact/reasoning check of your notes or cheatsheet against the course's slides and the web. | None. |
| [`obsidian-backlinks`](./skills/obsidian-backlinks) | Adds `[[#Heading]]` same-file backlinks between concepts in one Obsidian note. | None (works on any markdown file, Obsidian not required to run it — just to render the links). |
| [`explain-slides`](./skills/explain-slides) | Produces a lecturer-style, slide-by-slide deep explanation of a lecture PDF. | None. |
| [`canvas-deadlines`](./skills/canvas-deadlines) | Pulls upcoming Canvas (`canvas.*`) deadlines and prints them as ready-to-send [Oh My Days](https://ohmy.day) quick-capture messages. | A Canvas API token in your OS keychain (see below) — **required**, this skill will not work without it. |

## Setup

### 1. LaTeX (for `to-cheatsheet`, `slides-to-cheatsheet`, `condense-cheatsheet`)

Any TeX distribution that provides `pdflatex` works:

```sh
# macOS
brew install --cask mactex-no-gui   # or: basictex, then: sudo tlmgr install extsizes multicol titlesec

# Debian/Ubuntu
sudo apt install texlive-latex-extra texlive-fonts-extra
```

The skills use these packages from the template: `extsizes`, `multicol`, `titlesec`, `xcolor`, `listings`, `graphicx`. A full `texlive` / `mactex` install already has all of them; a minimal install may need them added explicitly.

### 2. `pdfplumber` (for `condense-cheatsheet`, and recommended for `to-cheatsheet`/`slides-to-cheatsheet`)

```sh
pip install pdfplumber
```

Used to measure exact rendered font sizes and column fill — don't skip this, the skill relies on it instead of eyeballing rendered pages.

### 3. Canvas API token (required for `canvas-deadlines`)

This skill reads a **read-only** Canvas personal access token from the macOS Keychain (or the `CANVAS_TOKEN` environment variable on other platforms). The token is never committed, logged, or sent anywhere except directly to your Canvas host over HTTPS.

1. In Canvas: **Account → Settings → New access token**. Copy it.
2. In your own terminal (not through Claude, so the token never enters the conversation):

   **macOS:**
   ```sh
   security add-generic-password -U -s canvas-api-token -a <your-canvas-host> -w "$(pbpaste)" && pbcopy < /dev/null
   ```
   e.g. `-a canvas.nus.edu.sg`, or whatever your institution's Canvas hostname is.

   **Linux/Windows (or if you'd rather not use Keychain):**
   ```sh
   export CANVAS_TOKEN="paste-your-token-here"
   ```
   (add to your shell profile to persist it)

3. Run the skill, passing `--host` if your Canvas isn't `canvas.nus.edu.sg` (the default — override it for your own institution) and `--tz` if you're not in Singapore time.

If the token expires or is revoked, Canvas returns 401 — just repeat step 1–2 with a fresh token.

**Oh My Days specifics:** this skill's output format targets the [Oh My Days](https://ohmy.day) Telegram bot's quick-capture grammar (`<title> by <date> <time> to <MODULE>`), filing each task into a bot list named after its module, so create one list per module first. A task whose list doesn't exist isn't rejected: the bot folds `to <MODULE>` into the title and files it in Inbox. The output is ready-to-send `/import` batches of up to eight tasks (the bot previews each batch and adds it with one confirmation); `--one-per-message` prints separate messages instead. Pass `--no-module-lists` to put the module code at the start of the title instead (`<MODULE> <title> by <date> <time>`), or `--list NAME` to file everything into one list. If you use a different reminders app, the skill is still useful for pulling structured Canvas deadlines — only the final message format in `skills/canvas-deadlines/SKILL.md`'s "Format reference" section is Oh My Days-specific and would need adjusting for another target.

## Conventions these skills share

- `Lectures/<name>.pdf` — source slide decks, one folder per course.
- `cheatsheets/<course>.tex` / `.pdf` — one cumulative cheatsheet per course, built up lecture by lecture.
- `explanations/<name>.md` — deep per-lecture explanations from `explain-slides`.
- `${CLAUDE_PLUGIN_ROOT}` is used throughout `SKILL.md` files to reference this plugin's own `references/` scripts and templates — this is a standard Claude Code plugin variable, resolved automatically once the plugin is installed; you don't need to set it yourself.

## License

MIT — see the repository root [LICENSE](../LICENSE).
