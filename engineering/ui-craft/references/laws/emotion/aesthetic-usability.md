---
name: Aesthetic-usability effect
slug: aesthetic-usability
group: emotion
aliases: [beauty, visual polish, attractiveness bias, first impressions, craft]
baseline: false
applies_when:
  - first impressions: landing pages, onboarding, empty states
  - products competing on trust (finance, health, B2B)
  - polishing passes and refinement
skip_when:
  - never skipped, but it never justifies sacrificing usability
tensions:
  - occams-razor: craft is not decoration; polish should come from precision, not effects.
  - cognitive-load: decorative richness adds extraneous load.
  - accessibility-pour: low-contrast "elegant" grey text fails people.
related: [peak-end, visual-hierarchy, pragnanz, similarity]
---

# Aesthetic-usability effect

> People perceive attractive designs as easier to use, and are more tolerant of their minor problems.

## Intent
Kurosu and Kashimura (1995) found people rated attractive ATM layouts as more usable, even when the underlying function was identical. Attractive design creates a positive emotional response that makes people more patient, more confident and more forgiving. It also builds trust: a polished interface signals a careful company.

This cuts two ways. Polish can mask usability problems in testing (people blame themselves instead of the design). And "attractive" is not "decorated": the strongest aesthetic effect comes from precision (consistent spacing, deliberate type, restrained colour, real content) rather than effects. AI slop is often superficially flashy but reads as cheap because it lacks precision and character; it fails this law despite trying hard to satisfy it.

## When it matters
- **First visits**: aesthetic judgments form in ~50ms.
- **Trust-sensitive products**: money, health, data.
- **Competitive markets**: craft differentiates when features are similar.

## When it doesn't
Never a reason to choose form over function. In usability testing, watch behaviour, not stated satisfaction.

## Apply
- Get craft from precision: a spacing scale, a type scale, aligned edges, consistent components.
- Restrain the chrome; put richness into one or two content moments (a real product image, a beautiful chart).
- Give the product a character derived from what it is (see the Direction in DESIGN.md), not a trend.
- Use real or plausible content in designs, never lorem ipsum or `$123,456`.
- Test with real tasks; don't let polish hide problems.

## Smells
- Effects (gradients, glows, glass, blobs) substituting for spacing and type precision. [code, render]
- Generic look that could belong to any product. [render]
- Placeholder or obviously fake content. [render]
- Low-contrast text chosen for "elegance". [measure]

## Examples
- Good: a note-taking app with a quiet paper-tinted neutral palette, a carefully set serif for note titles and one ink-blue accent, where the content itself is the visual.
- Bad: a fintech dashboard with neon gradients and glassmorphism cards. It looks like a template and lowers trust. Fix: neutral surfaces, one accent, a single well-crafted chart.

## Sources
- Kurosu, M., & Kashimura, K. (1995). Apparent usability vs. inherent usability. CHI '95.
- Lindgaard, G. et al. (2006). Attention web designers: you have 50 milliseconds to make a good first impression! Behaviour & Information Technology 25(2).
- Laws of UX, "Aesthetic-Usability Effect": https://lawsofux.com/aesthetic-usability-effect/
