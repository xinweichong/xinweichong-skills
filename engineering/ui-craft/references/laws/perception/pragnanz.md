---
name: Law of Prägnanz
slug: pragnanz
group: perception
aliases: [law of simplicity, good figure, simplicity of form]
baseline: false
applies_when:
  - logos, icons, illustrations, charts
  - layouts with many shapes, overlapping layers or decorative elements
  - any screen that feels busy without obvious reason
skip_when:
  - intentionally rich content moments (an illustration, a product render) where complexity is the point
tensions:
  - aesthetic-usability: decoration is tempting; Prägnanz says each extra shape costs perception.
  - occams-razor: overlapping principle; Occam is about elements and features, Prägnanz about form and shape.
related: [closure, figure-ground, occams-razor, cognitive-load]
---

# Law of Prägnanz

> People perceive complex or ambiguous images in the simplest form available, because that takes the least effort.

## Intent
The visual system resolves what it sees into the simplest stable interpretation: overlapping circles become "two circles", not a complicated outline. Design that works with this gives the eye simple, regular forms to latch onto. Design that fights it (irregular shapes, competing layers, ambiguous overlaps) forces extra work just to see what's there, before any meaning is extracted.

On screens this shows up as layout regularity (consistent alignment, a clear grid, few distinct shapes) and in iconography and charts, where the simplest form that carries the meaning reads fastest. Blobs, glows, stacked translucent layers and ornamental shapes behind content all add forms the eye has to resolve and then discard.

## When it matters
- **Icons and data visualisation**: simple forms read at small sizes and at a glance.
- **First impressions**: a regular, simple layout reads as calm and trustworthy before any content is read.
- **Glanceable UIs** (dashboards, mobile notifications, wearables).

## When it doesn't
Inside a deliberate rich moment, such as a hero illustration, simplicity of the surrounding chrome matters more than simplicity of the art.

## Apply
- Align to one grid; reduce the number of distinct left edges on a screen.
- Use few, regular shapes: one radius family, one icon style, consistent line weights.
- Remove decorative layers behind content (blobs, glows, grid backgrounds, radial washes) unless they carry meaning.
- In charts, choose the simplest mark that answers the question; drop 3D, shadows and gradients on bars.
- Icons: simple geometric line icons from one set at one stroke.

## Smells
- Decorative blobs, orbs, glows or grid-line backgrounds behind content. [code, render]
- Many distinct left alignment lines in one section. [render]
- Charts with 3D, gradient fills or glow on marks. [code, render]
- Overlapping translucent cards or "glass" layers stacked for effect. [code, render]

## Examples
- Good: a landing page where text, one product image and two buttons share three alignment lines.
- Bad: a hero with a purple orb, a grid background, a floating glass card and a gradient headline layered over each other. Fix: remove the layers, keep one visual with a clear idea.

## Sources
- Koffka, K. (1935). Principles of Gestalt Psychology.
- Laws of UX, "Law of Prägnanz": https://lawsofux.com/law-of-pragnanz/
