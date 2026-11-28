---
name: Working memory and chunking
slug: working-memory-chunking
group: memory
aliases: [Miller's law, chunking, 7±2, 4±1, short-term memory, magical number seven]
baseline: false
applies_when:
  - long numbers or codes people must read or type (card numbers, IBANs, OTPs, licence keys)
  - multi-step flows where information from one step is needed in another
  - long lists, menus, dense data tables
  - comparison tasks (plans, products, options)
skip_when:
  - the information stays visible while it's needed, so nothing has to be held in memory
tensions:
  - progressive-disclosure: hiding information forces people to remember it; keep what's needed for the current decision visible.
  - occams-razor: removing labels or context to simplify can push load into memory.
related: [cognitive-load, recognition-over-recall, proximity, hicks-law]
---

# Working memory and chunking

> People can hold only a few chunks in mind at once; group information into meaningful chunks and keep what's needed visible.

## Intent
Working memory, the mental scratchpad for what we're doing right now, holds roughly four chunks reliably (Miller's famous "seven, plus or minus two" overestimates for unrelated items; Cowan puts it near 4±1). It decays in seconds and is wiped by interruptions. Anything a design asks people to carry across steps, screens or scrolls draws on this tiny budget.

Chunking is how people stretch it: grouping individual items into meaningful units. "4111 1111 1111 1111" is four chunks; "4111111111111111" is sixteen digits. A form split into labelled sections is a few chunks; a wall of 20 fields is twenty. The number 7 is not a limit on menu items. The point is that **unstructured** information overloads memory, and structure fixes it.

The deeper rule: the interface should be the memory. If people need information from step 1 at step 3, show it at step 3.

## When it matters
- **Data entry** of long strings: formatting into groups cuts errors.
- **Multi-step flows**: checkout, setup wizards, comparisons across pages.
- **Older users, stressed users, interrupted contexts** (mobile, multitasking).

## When it doesn't
When everything needed is on screen at once and grouped. Then memory isn't the bottleneck.

## Apply
- Format long numbers and codes in groups (card numbers 4-4-4-4, phone numbers by local convention, OTP inputs as 3+3 or 6 boxes), and accept pasting ungrouped input.
- Break long forms into labelled sections of 3–6 fields.
- Carry context forward: show previous choices as a summary on later steps.
- In comparisons, put compared items side by side, with rows aligned.
- Keep critical reference info (order total, selected plan) persistent while it matters.
- Avoid asking people to copy values between screens; offer copy buttons or autofill.

## Smells
- Long codes or numbers displayed or input without grouping. [render]
- Multi-step flows that don't show earlier choices. [render]
- Instructions on one screen that must be remembered on the next. [render]
- Forms with 10+ fields and no grouping. [render]
- Comparison data spread across tabs so only one item is visible at a time. [render]

## Examples
- Good: a 2FA setup showing the recovery code as "4KX9-7PQ2-M3TR" with a copy button.
- Bad: a checkout's payment step that no longer shows the order total or shipping address. People open a new tab to check. Fix: a persistent order summary panel.

## Sources
- Miller, G. A. (1956). The magical number seven, plus or minus two. Psychological Review 63(2).
- Cowan, N. (2001). The magical number 4 in short-term memory. Behavioral and Brain Sciences 24(1).
- Laws of UX, "Miller's Law": https://lawsofux.com/millers-law/ and "Chunking": https://lawsofux.com/chunking/
