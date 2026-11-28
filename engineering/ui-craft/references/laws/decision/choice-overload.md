---
name: Choice overload
slug: choice-overload
group: decision
aliases: [paradox of choice, too many options, decision paralysis, overchoice]
baseline: false
applies_when:
  - pricing pages and plan selection
  - product catalogues, template galleries, theme pickers
  - onboarding that asks people to choose a path
  - settings with many equivalent options
skip_when:
  - experts with clear preferences who want the full range (they search and filter)
  - when good filtering and comparison tools make large sets tractable
tensions:
  - hicks-law: Hick's law is about time per decision; choice overload is about abandonment and dissatisfaction after it.
  - default-effect: a strong default solves overload but can steer people against their interest.
related: [hicks-law, default-effect, progressive-disclosure, cognitive-load]
---

# Choice overload

> Too many comparable options make people less likely to choose at all, and less satisfied with what they choose.

## Intent
Large sets of similar options increase the effort of comparing them and the fear of picking wrong. The result is deferral (choosing nothing), reliance on shortcuts (picking the first or the default), or regret afterwards. The effect is strongest when options are hard to compare, the person has no clear preference, and the stakes feel meaningful.

Interfaces fix this with curation, structure and comparison aids: fewer, clearly differentiated options; a recommended choice; filters that narrow sets by what the person cares about; side-by-side comparison of the attributes that matter.

## When it matters
- **Pricing and plans**: 3–4 clearly differentiated tiers convert better than 7.
- **Galleries and templates**: show curated starters, then "Browse all".
- **First-run setup**: ask one question at a time.

## When it doesn't
Expert or hobbyist audiences who enjoy the range, given strong filtering and sorting.

## Apply
- Limit comparable options to 3–5 where you control the set; make each clearly different in who it's for.
- Mark one as recommended for the typical person, with a reason.
- For big sets, lead with curated or popular picks and a filter, not the full grid.
- Provide side-by-side comparison on the attributes that differ; hide attributes that are identical across options.
- Let people change their mind easily (switch plans, change template), which lowers the stakes of choosing.

## Smells
- Pricing pages with 5+ tiers or tiers differing by obscure limits. [render]
- Template or theme pickers showing dozens of options with no curation. [render]
- Comparison tables listing many identical rows across options. [render]
- No recommendation where most people fit one option. [render]

## Examples
- Good: a website builder's first step offering four starter templates by purpose (portfolio, shop, blog, landing) plus "Browse 120 templates".
- Bad: a pricing page with Free, Starter, Basic, Plus, Pro, Business, Enterprise. Fix: three tiers named by audience, a recommended badge on the middle, Enterprise as a contact link.

## Sources
- Iyengar, S. S., & Lepper, M. R. (2000). When choice is demotivating. Journal of Personality and Social Psychology 79(6).
- Scheibehenne, B., Greifeneder, R., & Todd, P. M. (2010). Can there ever be too many options? A meta-analytic review. Journal of Consumer Research 37(3). (Effect depends on context.)
- Laws of UX, "Choice Overload": https://lawsofux.com/choice-overload/
