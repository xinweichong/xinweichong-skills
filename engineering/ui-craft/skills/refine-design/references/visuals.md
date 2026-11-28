# Visuals

For pass 8. This skill proposes visuals; it doesn't generate them.

## Does the screen need one?

Dashboards, settings and most app screens don't. Their moments come from the product: a chart drawn with care, real content, a status that feels alive, or a physical thing the product deals with built in code (a payment card with a chip and a number). Landing heroes and empty states usually do need a visual.

## Show the product first

The strongest visual is usually the product itself. Build a preview in code of what the page already promises, using the project's components and plausible data. Pick the one moment that proves the headline, not the whole app: a scheduling tool shows one week with a booked slot; a code-review tool, one diff with one comment. Showing what the copy already claims isn't inventing a feature. Frame it as a window or device only if that helps it read.

## When an image would help, propose it

Write the subject as one plain, physical sentence from the Direction's world. If it doesn't fit in one sentence, the idea isn't clear yet. Shapes of good sentences (derive your own):

- A backup tool → a small lighthouse on a dark rocky coast, its beam reaching into fog
- A language app → a stack of handwritten flashcards on a café table in afternoon light

Then put a prompt in the proposal's **Image prompts** section, built in this order: subject; setting; light and palette (name the page background colour so edges can blend); one style that fits the character (cinematic photo of one object, soft matte 3D, painted landscape, engraving across a whole editorial brand, product object render); composition (where the subject sits so text has room); exclusions (no text, logos, UI, watermark); aspect ratio at twice display size; the file name to save it under.

Leave an empty, unlabeled surface of the exact size in the meantime only if the owner applies the proposal; never a labelled placeholder.

## What fails

Glossy blobs, orbs, nebulae, chrome liquid, floating cubes, circuits, holograms, glowing brains, robots, rockets. Prompts asking for grain or paper texture (models bake in a checker pattern; add texture in code). A print style on one image while the rest of the page is a plain modern UI. Several subjects in one image. A visual on every section.

## Placing it

WebP or AVIF at 2× with real `alt`. Edges matched to the page (mask or gradient in the page colour); a hard rectangle in a different black is a sign. Static, or one slow subtle motion; no parallax. Fixed dimensions and high priority for hero images so nothing jumps.

---

Condensed from unslop's visuals reference by Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), CC BY 4.0.
