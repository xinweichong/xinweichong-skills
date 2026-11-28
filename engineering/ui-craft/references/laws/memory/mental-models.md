---
name: Mental models
slug: mental-models
group: memory
aliases: [conceptual model, user expectations, metaphors, information architecture]
baseline: false
applies_when:
  - naming features, navigation and objects
  - designing information architecture and data models people see
  - introducing a new concept or unusual interaction
  - migrations and redesigns of a product people already know
skip_when:
  - the screen follows a universal pattern people already know (login, checkout)
tensions:
  - jakobs-law: borrowed models from other products help, but must fit this product's real behaviour.
  - teslers-law: hiding system complexity behind a simple model works until the model leaks.
related: [jakobs-law, natural-mapping, recognition-over-recall, affordances-signifiers]
---

# Mental models

> People act on their internal picture of how a system works; design should match that picture, or teach a better one clearly.

## Intent
Everyone approaches a product with a model in their head, built from experience with similar products, the physical world and the words on the screen. They predict what will happen from that model. When the system behaves as predicted, it feels intuitive. When it diverges (a "Save" that also publishes, an "Archive" that deletes, a folder that is really a tag) people make errors and lose trust.

Designers carry the system's implementation model in their heads and easily expose it: database names in the UI, settings grouped by code module instead of by task. Good design presents a model aligned with the user's goals and vocabulary, and makes sure the system's behaviour actually fits it.

## When it matters
- **New products and concepts**: the first model people form sticks.
- **Redesigns**: changing a model people already hold is expensive; change it only with a clear win and a transition.
- **Domain tools**: use the domain's vocabulary, not the developer's.

## When it doesn't
Pure convention screens, where the model is universal and stable.

## Apply
- Name things in the user's vocabulary (from the context brief), not internal names (`workspace_entity`, "Sync job").
- Organise navigation and settings by user task, not by system architecture.
- Make object behaviour consistent: if something looks like a folder, it contains things and moving it moves its contents.
- When introducing a new concept, explain it once in place, with an example, at the moment it's first needed.
- Keep labels and outcomes aligned: the button says what will happen ("Publish", "Save draft"), and the result matches.

## Smells
- Internal or technical terms in the UI (IDs, enum values, system jargon). [render]
- Settings grouped by backend service rather than user task. [render]
- Action labels that don't match outcomes (Save that also sends). [code, render]
- One concept with several names across screens. [render]

## Examples
- Good: a photo app where "Albums" behave like real albums: a photo can be in several, deleting the album keeps the photos, and that's stated in the delete dialog.
- Bad: a CMS where "Archive" permanently deletes after 30 days with no warning. People expect archived things to be safe. Fix: rename to "Move to trash" and show the deletion date.

## Sources
- Norman, D. A. (2013). The Design of Everyday Things, revised ed. Basic Books.
- Nielsen Norman Group, "Mental Models": https://www.nngroup.com/articles/mental-models/
- Laws of UX, "Mental Model": https://lawsofux.com/mental-model/
