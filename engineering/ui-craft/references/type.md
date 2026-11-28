# Type pairings

The pool for stop 2 in [design-md.md](design-md.md). Propose 2–3 pairings that fit the chosen character, each with a reason. Everything here is free to use (Google Fonts or open licence) unless marked.

## Overused: propose only when they're the brand

These have become the default look of generated UI. They are fine typefaces; picking them without a reason signals that nobody picked.

- Sans: Inter, Geist, Space Grotesk, DM Sans, Poppins, Manrope, Plus Jakarta Sans, Outfit
- Serif display: Fraunces, Playfair Display, Instrument Serif, Newsreader used only as a hero headline
- Mono as decoration: Geist Mono or JetBrains Mono on labels, meta and eyebrows when the product isn't technical

The list goes stale; the maintainer skill's discover mode updates it.

## Pool by character

| Character | Interface family | Partner (optional, one) | Notes |
|---|---|---|---|
| Precise, technical, calm | IBM Plex Sans, Public Sans, Schibsted Grotesk | IBM Plex Mono or Commit Mono for figures only | Plex has true italics and a full family; good for dense apps |
| Fast, dense, engineering | Hanken Grotesk, Red Hat Text, Inter Tight (only if the brand uses Inter) | Martian Mono, IBM Plex Mono | Tight metrics suit 32–36px rows |
| Warm, human, approachable | Albert Sans, Onest, Be Vietnam Pro, Nunito Sans | Literata or Source Serif 4 for long reading | Rounded terminals read friendly without being childish |
| Editorial, literary, crafted | Source Sans 3 or Libre Franklin for UI | Literata, Spectral, Libre Caslon Text, Young Serif for headlines | Serif carries character; keep UI text sans |
| Institutional, trustworthy | Public Sans, Source Sans 3, Libre Franklin | Source Serif 4 | Government and finance-grade neutrality |
| Playful, bold, expressive | Bricolage Grotesque, Gabarito, Rethink Sans, Familjen Grotesk | Unbounded or Syne for display only | Use the display face for one or two headlines per page |
| Accessible first, broad audience | Atkinson Hyperlegible Next, Lexend | Atkinson Hyperlegible Mono | Designed for low vision and reading ease |
| Native, invisible, tool-like | System UI stack: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` | `ui-monospace, SFMono-Regular, Menlo, monospace` | A deliberate choice for utilities and internal tools; zero loading cost |
| Heritage, luxury, slow | EB Garamond, Cormorant (display), Bodoni Moda (display) | Libre Franklin for UI | High-contrast display serifs need 32px+ sizes |

## How to propose

- Give each pairing a one-line reason in the person's character words ("Plex Sans for exactness, its mono for figures so numbers align").
- Show the pairing at real sizes in a small sample when you can render (heading, body, a figure, a button).
- One interface family plus at most one partner. A display face is for large headlines only, never labels or buttons.
- Check language coverage for the product's locales (Cyrillic, Greek, Vietnamese, CJK, Arabic) before proposing.
- Prefer variable fonts and self-hosting (`next/font`, `@fontsource`) for performance; note the weight range needed (typically 400–600).
