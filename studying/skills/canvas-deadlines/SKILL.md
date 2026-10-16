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
   | `--list NAME` | the tasks filed into a list; the list must already exist in the bot, or the bot folds "to NAME" into the title |
   | `--host` / `--tz` | a Canvas other than `canvas.nus.edu.sg`, or a zone other than Singapore |

   Done when the script prints its `# N upcoming` header, or exits with an error.

2. If it exits without a token, give the user this to run **in their own Terminal** (not through Claude), after copying the token from Canvas (*Account → Settings → New access token*), so the token never enters the conversation:

   ```sh
   security add-generic-password -U -s canvas-api-token -a canvas.nus.edu.sg -w "$(pbpaste)" && pbcopy < /dev/null
   ```

   On a 401, the token has expired or been revoked: same command with a new token.

3. Show the messages exactly as printed, in a code block, one per line, so each copies cleanly. Then, briefly:
   - any `↳ shortened from:` lines: the title held a day or time word the bot would misread, so it was removed; the user can edit the message before sending if the removed words mattered;
   - the `# Skipped:` counts;
   - that each message is sent separately (the bot refuses several requests in one message), and that the bot's reply with Undo confirms each.

   Done when every printed message is in the code block unchanged.

## Format reference

Messages follow the bot's capture grammar, verified against it: `<MODULE> <title> by <Ddd D Mmm[ YYYY]> <h[:mm]am|pm>`. The module code leads the title rather than using `to <list>`, because an unknown list name silently becomes part of the title. Times are in the user's zone; the year appears only when it isn't this year.
