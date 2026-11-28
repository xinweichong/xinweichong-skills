---
name: Uniform connectedness
slug: uniform-connectedness
group: perception
aliases: [connectedness, connected elements, lines and connectors, steppers]
baseline: false
applies_when:
  - sequences and flows: steppers, timelines, progress tracks, pipelines
  - relationships between items: diagrams, node graphs, trees, org charts
  - a label or control must be tied to something it can't sit next to (chart annotations, callouts)
  - segmented controls and button groups that act as one choice
skip_when:
  - proximity or a shared region already links the items
  - lines would cross or tangle; restructure the layout instead
tensions:
  - pragnanz: connector lines add strokes; too many turn a diagram into a tangle.
  - common-region: both group strongly; pick one per relationship.
related: [proximity, common-region, continuity, goal-gradient]
---

# Uniform connectedness

> Elements joined by a line, or by a continuous shared surface, are seen as more related than elements that are merely close or alike.

## Intent
A visible connection is the strongest grouping cue there is; it beats proximity and similarity. People follow lines without effort, so a connector says "these are linked, and in this direction" more clearly than any label. A stepper's track, a timeline's spine, an arrow from an annotation to a data point all lean on this.

It also covers physical joining: a segmented control is read as one choice because its segments share one continuous surface, and a split button reads as one control.

The risk is that lines are expensive visually. Every connector is a stroke the eye must trace. Diagrams with many crossing lines, or decorative lines connecting things that are not related, cause people to infer relationships that don't exist.

## When it matters
- **Multi-step flows**: a connected stepper shows order and position at a glance.
- **Relational data**: dependencies, hierarchies, network views.
- **Charts**: annotations tied to their point.

## When it doesn't
Anywhere the relationship is already visible. Lines between list items or between unrelated cards are noise.

## Apply
- Use a connector only to express a real relationship, ideally with direction.
- Keep connectors quiet (muted colour, 1–1.5px) and the connected items strong, so the line supports rather than dominates.
- In steppers, colour the completed part of the track to show progress (see [goal-gradient](../emotion/goal-gradient.md)).
- Build choice groups (segmented controls, toggle groups) as one joined surface so they read as one decision.
- Route lines so they don't cross; if they must, rethink the layout.

## Smells
- Decorative lines or dotted connectors between unrelated sections. [render]
- Steppers drawn as separate floating circles with no track, so order is unclear. [render]
- Segmented control rendered as separate spaced buttons, read as independent actions. [render]
- Diagrams with crossing connectors in bright colours. [render]

## Examples
- Good: a deployment pipeline view where stages sit on one horizontal track, completed stages filled, the current stage marked, arrows showing direction.
- Bad: a "How it works" section with three numbered cards linked by decorative gradient arrows that don't represent a real sequence. Fix: remove the arrows, or make it a real ordered stepper if the steps are a sequence.

## Sources
- Palmer, S., & Rock, I. (1994). Rethinking perceptual organization: the role of uniform connectedness. Psychonomic Bulletin & Review 1(1).
- Laws of UX, "Law of Uniform Connectedness": https://lawsofux.com/law-of-uniform-connectedness/
