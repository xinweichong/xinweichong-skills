---
name: Scanning patterns
slug: scanning-patterns
group: attention
aliases: [F-pattern, Z-pattern, layer-cake pattern, Gutenberg diagram, reading gravity, above the fold]
baseline: false
applies_when:
  - text-heavy pages: docs, articles, search results, long lists
  - landing pages and heroes
  - deciding where headings, keywords and actions go
skip_when:
  - interactive canvases and tools where people work rather than scan
tensions:
  - visual-hierarchy: strong hierarchy can override default scanning; design both together.
  - serial-position: the start and end of a scan path get most attention.
related: [visual-hierarchy, serial-position, continuity, selective-attention]
---

# Scanning patterns

> People scan before they read, in predictable paths; place information where the eye already goes.

## Intent
Online, people read selectively. Eye-tracking research finds recurring patterns: on text-heavy pages without strong structure, an **F-pattern** (two horizontal sweeps near the top, then a vertical scan down the left edge); on pages with clear headings, a **layer-cake** pattern (eyes jump heading to heading); on sparse layouts, a **Z-pattern** from top-left to top-right, diagonally to bottom-left, then across. Attention drops sharply below the first screen and toward the right in LTR text.

The F-pattern is a symptom, not a goal: it means people are failing to find structure and falling back to the left edge. Good design gives scanners what they need where they look: meaningful headings, front-loaded words, keywords at line starts.

## When it matters
- **Content and documentation**: people hunt for a specific answer.
- **Search results and lists**: the first two words of each item get the attention.
- **Hero sections**: the first fixations decide whether people stay.

## When it doesn't
Focused task UIs (editors, canvases, forms in progress), where attention is already directed.

## Apply
- Front-load: put the distinguishing words first in headings, list items, buttons and links ("Billing settings", not "Settings for billing").
- Use descriptive headings every few paragraphs so the page supports the layer-cake pattern.
- Keep the left edge strong in LTR (RTL: right edge): labels, headings and key values there.
- Place the main message top-left (or top-centre for short centred heroes) and the primary action at the end of the natural path.
- Make the first screen self-sufficient: what it is, for whom, the main action.
- Bold or highlight only key phrases, not whole sentences.

## Smells
- Long paragraphs without headings or with vague headings ("Overview", "More info"). [render]
- List items or links that start with the same words ("Learn more about…", "Click here to…"). [code, render]
- Key action or value placed bottom-right of a dense block. [render]
- First screen that doesn't say what the product does. [render]

## Examples
- Good: a docs page where each H2 is a task ("Rotate an API key") and the first sentence under it answers the question.
- Bad: a feature list where every item begins "Seamlessly…". People can't tell items apart by scanning. Fix: start each with its distinctive noun.

## Sources
- Nielsen, J. (2006; updated Pernice 2017). F-Shaped Pattern of Reading on the Web: https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/
- Pernice, K. (2019). Text scanning patterns: https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/
- Wheildon, C. (1995). Type and Layout. (Gutenberg diagram / reading gravity.)
