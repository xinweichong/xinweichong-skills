---
name: Error prevention and recovery
slug: error-prevention-recovery
group: interaction
aliases: [error handling, undo, confirmation dialogs, inline validation, forgiveness, destructive actions]
baseline: false
applies_when:
  - forms and data entry
  - destructive or irreversible actions (delete, send, publish, pay, overwrite)
  - any screen that can show an error state
  - bulk operations
skip_when:
  - read-only screens with no inputs or actions
tensions:
  - fitts-law: easy-to-hit destructive actions cause accidents; separate them from frequent targets.
  - doherty-threshold: confirmation dialogs slow the flow; prefer undo for reversible actions.
  - postels-law: liberal input acceptance prevents many errors before they happen.
related: [postels-law, system-status, fitts-law, default-effect, accessibility-pour]
---

# Error prevention and recovery

> Design so mistakes are hard to make, easy to notice, and cheap to undo.

## Intent
People make two kinds of errors: slips (meaning to do the right thing and doing something else, like clicking Delete instead of Edit) and mistakes (doing what they intended based on a wrong understanding). Good design reduces both, and accepts that errors will still happen, so it makes them visible early and recoverable.

The order of preference: prevent (constrain input, good defaults, clear labels), then catch early (inline validation as people go), then recover (undo, drafts, trash), then explain (error messages that say what happened and how to fix it). Confirmation dialogs are the weakest tool: people learn to click through them. Undo is stronger for anything reversible.

## When it matters
- **Destructive actions**: deletion, sending, payments, publishing.
- **Forms**: the main source of user-facing errors.
- **High-stakes domains**: finance, health, infrastructure.

## When it doesn't
Read-only screens. Everywhere else, scale the effort to the cost of the error.

## Apply
- Constrain inputs: pickers, selects and input types (`type="email"`, `inputmode="numeric"`) instead of free text where appropriate.
- Validate inline on blur (not on every keystroke), and show success for complex fields (password rules).
- Error messages: next to the field, say what's wrong and how to fix it in plain words, never just "Invalid input". On submit, move focus to the first error and summarise at the top for long forms.
- Prefer undo (toast with "Undo" for 5–10 seconds, or a trash) over confirmation for reversible actions.
- For irreversible actions, confirm with a dialog naming the object and consequence ("Delete project 'Atlas' and its 32 files?"), and for severe cases require typing the name.
- Keep the user's input after errors; never clear a form on failure.
- Disable or hide actions that can't currently succeed, with a reason.
- Errors from the system (network, server) get a retry action and keep work intact.

## Smells
- Generic error messages ("Something went wrong", "Invalid input"). [code, render]
- Errors shown only at the top of a long form, far from the fields. [render]
- Destructive actions with no confirm or undo. [code, render]
- Confirmation dialogs with "Are you sure?" and OK/Cancel buttons. [code, render]
- Form cleared after a failed submit. [code]
- Validation firing on every keystroke while the user is still typing. [code]
- No error state designed for data-loading components. [code, render]

## Examples
- Good: archiving an email removes it instantly with an "Archived · Undo" toast; deleting a workspace requires typing its name.
- Bad: a delete icon in a table row that deletes immediately, next to the edit icon. Fix: move it to an overflow menu, delete with an undo toast.

## Sources
- Nielsen, J. (1994). 10 usability heuristics, #5 Error prevention and #9 Help users recognize, diagnose, and recover from errors: https://www.nngroup.com/articles/ten-usability-heuristics/
- Norman, D. A. (2013). The Design of Everyday Things. (Slips and mistakes.)
- Nielsen Norman Group, "Error-Message Guidelines": https://www.nngroup.com/articles/error-message-guidelines/
