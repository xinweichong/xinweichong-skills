---
name: canvas-deadlines
description: Use when the user wants their upcoming Canvas assignments, quizzes or deadlines listed, pulled into Oh My Days, or turned into reminders (e.g. "what's due on Canvas", "get my Canvas deadlines", "add my assignments to Oh My Days"). Reads NUS Canvas (canvas.nus.edu.sg) read-only and prints one ready-to-send Oh My Days message per item.
---

# Canvas Deadlines

Turn the user's Canvas deadlines into quick-capture messages they send to the Oh My Days bot themselves, one message per task. The skill reads Canvas only; it never writes to Canvas or to Oh My Days.

## Steps

1. Run the script, passing through whatever the user asked for:

   ```sh
   python3 "${CLAUDE_PLUGIN_ROOT}/skills/canvas-deadlines/scripts/canvas_deadlines.py" [options]
   ```

   | Option | Use when the user asks for |
   |---|---|
   | `--days N` | a different horizon than 120 days |
   | `--course CS2040S` (repeatable) | only some modules |
   | `--overdue` | past-due work they haven't submitted |
   | `--list NAME` | every task filed into one list instead of its module's list |
   | `--no-module-lists` | a module that has no list in the bot yet: its code leads the title instead |
   | `--one-per-message` | separate messages instead of `/import` batches |
   | `--host` / `--tz` | a Canvas other than `canvas.nus.edu.sg`, or a zone other than Singapore |

   Done when the script prints its `# N upcoming` header, or exits with an error.

2. If it exits without a token, give the user this to run **in their own Terminal** (not through Claude), after copying the token from Canvas (*Account → Settings → New access token*), so the token never enters the conversation:

   ```sh
   security add-generic-password -U -s canvas-api-token -a canvas.nus.edu.sg -w "$(pbpaste)" && pbcopy < /dev/null
   ```

   On a 401, the token has expired or been revoked: same command with a new token.

3. Show each `## Batch` as its own code block, from `/import` to its last line, exactly as printed: each block is one message to the bot. Then, briefly:
   - any `↳` lines: the title held a day or time word the bot would misread, so it was removed; the user can edit that line before sending if the removed words mattered;
   - the `# Skipped:` counts;
   - that the bot previews each batch (tasks, lists, and any line it can't read) and adds nothing until **Import** is pressed, with **Undo import** after.

   With `--one-per-message`, show the messages in one code block, one per line, each sent separately.

   Done when every printed batch or message is in a code block unchanged.

## Format reference

Each line follows the bot's capture grammar, verified against it, and a batch holds at most 8 lines, the most one `/import` adds: `<title> by <Ddd D Mmm[ YYYY]> <h[:mm]am|pm> to <MODULE>`, filing each task into the bot list named after its module. The user keeps one list per module, so every `to <MODULE>` names an existing list; a missing one is not an error to the bot, which folds "to <MODULE>" into the title and files the task in Inbox. When the user says a module has no list yet, rerun with `--no-module-lists`, which puts the code at the start of the title instead. Times are in the user's zone; the year appears only when it isn't this year.
