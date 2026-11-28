---
name: Cognitive load
slug: cognitive-load
group: complexity
aliases: [mental effort, extraneous load, intrinsic load, information overload, visual noise]
baseline: true
applies_when:
  - every screen
  - especially dense dashboards, forms, settings, onboarding and anything used under stress
skip_when:
  - never skipped
tensions:
  - occams-razor: removing elements reduces load until you remove ones people need.
  - aesthetic-usability: decoration adds extraneous load; richness belongs in content moments.
  - progressive-disclosure: hiding reduces visible load but adds navigation load.
related: [working-memory-chunking, hicks-law, occams-razor, progressive-disclosure, visual-hierarchy, recognition-over-recall]
---

# Cognitive load

> The mental effort a screen demands; when it exceeds what people have available, they slow down, make errors or give up.

## Intent
Cognitive load has three parts. **Intrinsic** load comes from the task itself (comparing insurance plans is hard). **Extraneous** load comes from the design: deciphering layout, decoding unclear labels, filtering decoration, remembering things the screen could have shown. **Germane** load is effort that goes into understanding and learning. Design can't remove intrinsic load, but it should eliminate extraneous load so all the effort goes to the task.

Load is a budget that varies with context: someone multitasking on mobile, stressed, or using a second language has much less to spend. Every extraneous demand (a gradient to look past, an ambiguous icon, an inconsistent layout, a choice that didn't need to be asked) spends from that budget.

## When it matters
- **Complex tasks**: intrinsic load is already high, so extraneous load tips people over.
- **Stressful contexts**: payments, health, errors, incidents.
- **Novices**: everything is new, so everything costs.

## When it doesn't
It always matters; what changes is how much headroom the context leaves.

## Apply
- Remove extraneous visual noise: decoration, redundant icons, competing colours, borders that spacing could replace.
- One primary task per screen; secondary tasks quieter or elsewhere.
- Use conventions ([jakobs-law](../memory/jakobs-law.md)) so nothing needs learning.
- Keep needed information visible instead of making people remember it ([working-memory-chunking](../memory/working-memory-chunking.md)).
- Use plain, specific language; avoid jargon from the system's model.
- Reduce decisions: smart defaults, fewer options, a recommended path.
- Consistent layout across screens so people don't relearn.
- Scale density to audience: experts tolerate density with strong structure; novices need more space and fewer elements.

## Smells
- Many competing accent colours, gradients or effects on one screen. [render, measure]
- More than one primary task per screen. [render]
- Jargon or system terms in labels. [render]
- Inconsistent layouts for similar screens. [render]
- Long blocks of instructions. [render]
- High counts of distinct colours, font sizes, radii or shadows. [measure]

## Examples
- Good: a bank transfer screen with three fields, the account balance visible, a clear fee line and one "Send" button.
- Bad: an analytics dashboard with 14 equal-sized charts in different colours, each with its own legend. Fix: one main chart, a ranked list, two stat figures, one palette.

## Sources
- Sweller, J. (1988). Cognitive load during problem solving. Cognitive Science 12(2).
- Nielsen Norman Group, "Minimize Cognitive Load to Maximize Usability": https://www.nngroup.com/articles/minimize-cognitive-load/
- Laws of UX, "Cognitive Load": https://lawsofux.com/cognitive-load/
