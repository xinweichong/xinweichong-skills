# Signs of slop

The catalog the audit checks against. Each line is a **sign → fix**, then how to detect it and the law it violates. Detection tags: `[measure]` the measure script flags it, `[code]` grep or read the source, `[render]` visible in a screenshot.

A sign only counts with evidence. One gradient on a real brand logo is a brand; gradients on every card is a sign. Judge against `DESIGN.md`: a value the project deliberately chose is not slop just because it appears below. Still note it as a suggested DESIGN.md edit if it's a strong tell.

## Surfaces and colour

- **Hue-to-hue gradients** (violet→blue, purple→pink, cyan→indigo) on backgrounds, cards, buttons or the active nav item → one neutral surface; the accent only where it means something. `[measure]` `bg-gradient-to-*`, `linear-gradient(` with two hues · [von-restorff](../../../references/laws/attention/von-restorff.md)
- **Gradient text** in headings, figures or the wordmark → solid primary text. `[measure]` `bg-clip-text`, `-webkit-background-clip: text` · [visual-hierarchy](../../../references/laws/attention/visual-hierarchy.md)
- **Coloured glows**: coloured box-shadows, drop-shadows on icons or emoji, glowing pills → remove; depth from surface steps and hairlines. `[measure]` `shadow-[0_0_…rgba(…)]`, `drop-shadow`, coloured `box-shadow` · [figure-ground](../../../references/laws/perception/figure-ground.md)
- **Radial washes, blurred blobs and orbs** behind content → remove. `[code]` `blur-3xl` on absolutely positioned coloured divs, `radial-gradient(` · [pragnanz](../../../references/laws/perception/pragnanz.md)
- **Neon or saturated borders** → hairline at 6–10% of the text colour. `[code]` `border-purple-500`, `ring-*` used decoratively · [common-region](../../../references/laws/perception/common-region.md)
- **Many near-identical tints** for text (five lavenders, eight greys) → three text roles (primary, secondary, muted) from one ramp. `[measure]` distinct colour count · [weber-fechner](../../../references/laws/attention/weber-fechner.md)
- **Everything highlighted**: accents on every card, icon tile and badge → one accent used once or twice per screen. `[render]` · [von-restorff](../../../references/laws/attention/von-restorff.md)
- **Glassmorphism**: translucent cards with backdrop blur, inner white highlight and coloured shadow → plain raised surface with a hairline. `[code]` `backdrop-blur`, `bg-white/10` · [figure-ground](../../../references/laws/perception/figure-ground.md)
- **Decorative backgrounds**: grid-line patterns, repeating stripes, dot matrices, spotlight glows following the cursor → plain background. `[code]` `bg-[linear-gradient(…)_1px…]`, `bg-grid`, mask-image grid · [pragnanz](../../../references/laws/perception/pragnanz.md)
- **Pure black with neon accent** (near-black page with one acid green, electric blue or vermilion accent and nothing else) when the product isn't about night, terminals or signals → a ramp tinted toward the product's world. `[render]` · [aesthetic-usability](../../../references/laws/emotion/aesthetic-usability.md)

## Type

- **Heavy headings** at 700–900 → 400–600, hierarchy from size and colour. `[measure]` `font-bold`, `font-extrabold`, `font-black` on headings · [visual-hierarchy](../../../references/laws/attention/visual-hierarchy.md)
- **Uppercase tracked labels** (`NAVIGATION`, `TOTAL REVENUE`) → sentence case, normal tracking. Not a sign when the design source specifies them as a signature voice in a defined role. `[measure]` `uppercase tracking-wide(r|st)` · [visual-hierarchy](../../../references/laws/attention/visual-hierarchy.md)
- **Too many sizes and weights** → 3–5 sizes from a scale, two or three weights. `[measure]` distinct font-size and weight counts · [weber-fechner](../../../references/laws/attention/weber-fechner.md)
- **Flat hierarchy**: heading and body sizes less than 1.2× apart → widen the scale. `[measure]` · [visual-hierarchy](../../../references/laws/attention/visual-hierarchy.md)
- **Mixed number formats** (`$48,210` next to `$124,860.40`, `07`, `7.0`) → one format, `tabular-nums`. `[render]` · [similarity](../../../references/laws/perception/similarity.md)
- **Negative tracking on small text** → 0 below 16px; tight tracking only on display sizes. `[code]` `tracking-tight` on `text-sm`/`text-xs` · [accessibility-pour](../../../references/laws/access/accessibility-pour.md)
- **One word picked out** in a headline by colour, italic, gradient or highlighter → the whole headline in one style; let the words carry the emphasis. `[render]` · [von-restorff](../../../references/laws/attention/von-restorff.md)
- **Italic serif hero headline** (an italic display serif for the big headline on a product that isn't editorial) → upright, chosen for the character. `[code]` `italic` with a serif display family · [aesthetic-usability](../../../references/laws/emotion/aesthetic-usability.md)
- **Unchosen default face** (Inter or Geist from the starter, with nothing else deciding the type) → propose pairings from `references/type.md` at stop 2. `[code]` font imports · [aesthetic-usability](../../../references/laws/emotion/aesthetic-usability.md)

## Icons

- **Emoji as icons or decoration** in nav, labels, headings, status (🏠 📥 🚀 💰 ⚠️ 📈 🔥 ✨) → one line-icon set, or nothing. `[measure]` emoji count · [similarity](../../../references/laws/perception/similarity.md)
- **Emoji in counts and pills** (`18 👤`) → the plain number. `[measure]`
- **Icons at mixed sizes, strokes, sets or colours** → one set, one size (16 or 18), one stroke (1.5), text-role colour. `[code]` multiple icon packages imported · [similarity](../../../references/laws/perception/similarity.md)
- **Icons off the column** (labels start at different x positions) → fixed icon box width, fixed gap. `[render]` · [continuity](../../../references/laws/perception/continuity.md)
- **Sparkle for anything AI** → remove, or a plain icon only where it explains. `[code]` `Sparkles` icon, ✨ · [occams-razor](../../../references/laws/complexity/occams-razor.md)
- **Icon tile stack**: a rounded coloured square holding an icon above every card heading → drop the tile; a plain icon inline with the heading if it helps, or none. `[render]` · [occams-razor](../../../references/laws/complexity/occams-razor.md)

## Spacing

- **Arbitrary values** (`mt-[13px]`, `h-[31px]`, `gap-[18px]`) → steps on the 4px scale. `[measure]` · [proximity](../../../references/laws/perception/proximity.md)
- **Uneven rows and gaps** in one list → one row height, one gap. `[render]` · [similarity](../../../references/laws/perception/similarity.md)
- **Ambiguous grouping**: headings or labels as close to the previous group as to their own → smaller inside, bigger between. `[render]` · [proximity](../../../references/laws/perception/proximity.md)
- **Uneven padding** across sibling cards → one padding. `[code]` · [similarity](../../../references/laws/perception/similarity.md)
- **Dead bands**: a big empty gap above a section and cramped space below, or a hero with an empty band below its content → balanced rhythm; let the next section leak above the fold. `[render]` · [closure](../../../references/laws/perception/closure.md)

## Copy

- **Greeting headlines** (`Welcome back, Sam! 👋`) → the page name or period as the title. `[render]` · [visual-hierarchy](../../../references/laws/attention/visual-hierarchy.md)
- **Exclamation marks**, especially `!!` → plain statements. `[measure]` · [aesthetic-usability](../../../references/laws/emotion/aesthetic-usability.md)
- **Changes without a baseline** (`+12%`) → `+12% vs last month`. `[render]` · [recognition-over-recall](../../../references/laws/memory/recognition-over-recall.md)
- **Wordy placeholders** (`Search anything...`) → `Search`. `[code]`
- **Hype words**: supercharge, seamless, unlock, effortless, magic, revolutionise, game-changing, next-level, AI-powered on everything → what the thing actually does. `[measure]` · [mental-models](../../../references/laws/memory/mental-models.md)
- **Generic headline** that fits any product (`Build faster with AI`) → what this product does for whom, with its own nouns. `[render]` · [scanning-patterns](../../../references/laws/attention/scanning-patterns.md)
- **Unverifiable claims** (`Trusted by 10,000+ teams`, `10x faster`, five stars with no source) → ask; make specific and quiet if real, remove if not. List in Open questions. `[render]`
- **Fake data** (`$123,456`, `[Name]`, `Lorem`) → plausible values. `[measure]` · [aesthetic-usability](../../../references/laws/emotion/aesthetic-usability.md)
- **Em-dash overuse** in UI copy (several per screen, dashes in labels) → commas, periods or a shorter sentence. `[measure]`
- **Aphoristic cadence**: short punchy pairs (`Less noise. More signal.`, `X. Not Y.`) stacked across sections → one plain sentence that says what the product does. `[render]`
- **Vague button labels** (`Submit`, `OK`, `Continue` where the outcome is specific) → the outcome (`Create invoice`, `Send 3 messages`). `[code]` · [hicks-law](../../../references/laws/decision/hicks-law.md)
- **Label drift**: the action is called one thing on the button and another in the result (`Publish` → toast `Saved`) → one name for one thing. `[code]` · [mental-models](../../../references/laws/memory/mental-models.md)
- **Trailing periods** on labels, headings and buttons → none. Paragraphs keep them. `[render]`

## Structure tics

Patterns that are fine once and slop when they appear on every section.

- **Eyebrow labels**: a small label or chip above every heading (`FEATURES`, `How it works`, `✨ New`) → drop it; the heading says what the section is. `[render]` · [occams-razor](../../../references/laws/complexity/occams-razor.md)
- **Numbered sections** (`01 / 02 / 03`) on content that isn't a sequence → remove numbers; keep them only for real steps. `[render]` · [mental-models](../../../references/laws/memory/mental-models.md)
- **Separator tics**: meta joined with ` · ` everywhere, `WORD — fragment` labels, a `→` on every link and button → plain labels; arrows only where they mean "go to". `[measure]` · [similarity](../../../references/laws/perception/similarity.md)
- **Side-tab accent**: a coloured bar down one side of a rounded card → remove, or a full quiet border for selection state. `[code]` `border-l-4` on rounded cards · [common-region](../../../references/laws/perception/common-region.md)
- **Ghost card**: a hairline border *and* a wide soft shadow on the same card → one or the other. `[code]` · [common-region](../../../references/laws/perception/common-region.md)
- **Cards inside cards** → one level of container; spacing or dividers inside. `[code]` · [common-region](../../../references/laws/perception/common-region.md)
- **Bento for its own sake**: a grid of unequal tiles that doesn't reflect any real difference in importance → sizes that follow importance. `[render]` · [visual-hierarchy](../../../references/laws/attention/visual-hierarchy.md)
- **Everything centred and stacked** in a hero with a visual → asymmetric split or text over a large product view. `[render]` · [scanning-patterns](../../../references/laws/attention/scanning-patterns.md)

## Components

- **Glowing pills** for counts, plans, shortcuts or status → quiet muted text, keycaps for shortcuts. `[code]` · [von-restorff](../../../references/laws/attention/von-restorff.md)
- **Badges everywhere** (`PRO`, `New ✨`, `Beta 🚀`, `Hot`) → remove, or one quiet text badge where real. `[render]` · [selective-attention](../../../references/laws/attention/selective-attention.md)
- **Everything a pill**: search, buttons, cards, inputs all fully rounded → radius by size, nested radius maths (inner = outer − padding). `[measure]` `rounded-full` count · [similarity](../../../references/laws/perception/similarity.md)
- **Chart costume**: rainbow bars in one series, glowing or pill-shaped bars, 3D, uppercase day labels → one accent on what matters, neutral steps for the rest, muted grid. `[render]` · [pragnanz](../../../references/laws/perception/pragnanz.md)
- **Decoration in stat cards** (sparklines, mini bars, icons on every KPI) → label, figure, change with baseline. `[render]` · [occams-razor](../../../references/laws/complexity/occams-razor.md)
- **Equal cards in a row** each with the same layout or chart → one main chart, compact stats, varied widths. `[render]` · [visual-hierarchy](../../../references/laws/attention/visual-hierarchy.md)
- **Logo as gradient tile with sparkle** or a glossy orb → wordmark in the main family plus a flat glyph in one colour. `[render]`
- **Hard offset shadow** (`4px 4px 0 #000`) as a costume when the brand isn't neo-brutalist → the ramp's normal elevation. `[code]` · [aesthetic-usability](../../../references/laws/emotion/aesthetic-usability.md)

## Landing pages and heroes

- **Announcement pill above the headline** (`✨ Introducing X 2.0 →`) → remove, or a quiet text link if it's real news. `[render]` · [selective-attention](../../../references/laws/attention/selective-attention.md)
- **Three or more hero buttons**, or chips and avatar rows stacked under them → one primary, at most one secondary. `[render]` · [hicks-law](../../../references/laws/decision/hicks-law.md)
- **Social proof costume** (avatar stack, five stars, `Loved by 10k+`) with no source → ask; quiet and specific or gone. `[render]`
- **Feature grid of emoji + bold title + vague line** → fewer features, concrete copy, line icons or none. `[render]` · [occams-razor](../../../references/laws/complexity/occams-razor.md)
- **Parallax and float-on-scroll** → static layout. `[code]` · [cognitive-load](../../../references/laws/complexity/cognitive-load.md)
- **Visual on every section** → one visual where it helps, usually the hero. `[render]` · [von-restorff](../../../references/laws/attention/von-restorff.md)

## Visuals

- **AI imagery defaults**: glossy blobs, orbs, liquid chrome, nebulae, floating cubes, robots, glowing brains, circuit lines, holograms → the product itself, or one concrete image from the product's world. `[render]` · [aesthetic-usability](../../../references/laws/emotion/aesthetic-usability.md)
- **Text or fake UI baked into images** → real text on the page; images without text. `[render]` · [accessibility-pour](../../../references/laws/access/accessibility-pour.md)
- **Images that don't sit in the page**: hard rectangle, a different black, mismatched light → background matched to the page, soft mask at the edges. `[render]` · [figure-ground](../../../references/laws/perception/figure-ground.md)
- **Placeholder slots with labels** (`[Hero image]`, grey box with "Image") → a coded product preview, or an empty surface of the right size plus an image prompt in the proposal. `[render]`

## Motion

- **Loops on things that aren't live** (`animate-pulse`, `animate-ping`, breathing glow, shimmer on headings, fake blinking cursor, marquee of logos) → static. `[measure]` · [selective-attention](../../../references/laws/attention/selective-attention.md)
- **`transition-all` and `hover:scale`** on cards and buttons → named properties; colour or surface step on hover, 0.97–0.98 scale on press. `[measure]` · [doherty-threshold](../../../references/laws/time/doherty-threshold.md)
- **Bouncy springs and overshoot** on plain UI → one ease-out curve. `[code]`
- **Staggered fly-ins** from different directions on every element → at most one short fade-and-rise for the main content. `[code]` · [common-fate](../../../references/laws/perception/common-fate.md)
- **Animating layout properties** (width, height, top, left, margin, large blur) → transform and opacity. `[code]` · [doherty-threshold](../../../references/laws/time/doherty-threshold.md)
- **No reduced-motion fallback** → wrap motion in `prefers-reduced-motion: no-preference` or `motion-safe:`. `[measure]` · [accessibility-pour](../../../references/laws/access/accessibility-pour.md)

## Too-safe tasteful

The second generation of AI looks: what models produce when told "not purple gradients". Each is fine as a deliberate brand; as a default they read just as generated.

- **Cream and terracotta**: warm off-white page (around #F4F1EA), a display serif, a terracotta or clay accent (around #D97757) → only if the world is paper, clay, food or craft; otherwise derive from the actual world. `[measure]` · [aesthetic-usability](../../../references/laws/emotion/aesthetic-usability.md)
- **Newspaper cosplay**: hairline rules everywhere, zero radius, dense multi-column text, small caps, on a product that isn't editorial → the product's own structure. `[render]`
- **Mono-everything meta**: monospace on eyebrows, labels, captions and buttons on a non-technical product → mono only for figures or code. `[code]` · [similarity](../../../references/laws/perception/similarity.md)
- **Tinted near-black + serif hero + mono labels** as a combined uniform → choose each from the direction, not as a set. `[render]`
- **Template look** after cleanup: pure grey surface, Inter, white text, the old brand colour on one button, on a product whose world is warm or bright → a ramp tinted toward the world and an accent from it. `[render]`
- **Swap test**: replace the product name with a competitor's. If the screen still fits, it has no character yet → push the direction in copy, visual and signature. `[render]`

## Craft floor

Browser defaults left in place read as unfinished.

- **Default focus ring removed** (`outline-none` with no replacement) or browser-default focus on custom controls → a visible ring in the accent at ≥ 3:1. `[measure]` · [accessibility-pour](../../../references/laws/access/accessibility-pour.md)
- **Default text selection, scrollbars and caret** clashing with a dark theme → `::selection`, `scrollbar-color`, `caret-color` and `color-scheme` set. `[code]`
- **No `color-scheme`** on a dark theme (white form controls and scrollbars) → `color-scheme: dark`. `[code]`
- **No hover, active or disabled states** → each interactive element has all of them. `[code]` · [affordances-signifiers](../../../references/laws/interaction/affordances-signifiers.md)

## States

Generated screens are drawn in their ideal state only.

- **No empty state** → explains the area and offers the first action. `[code]` · [system-status](../../../references/laws/time/system-status.md)
- **No loading state**, or spinners that cause layout shift → skeleton matching the final layout. `[code]` · [doherty-threshold](../../../references/laws/time/doherty-threshold.md)
- **No error state** → what happened, retry, work kept. `[code]` · [error-prevention-recovery](../../../references/laws/interaction/error-prevention-recovery.md)
- **Only perfect mock data** (all names the same length, no overflow) → test with long names, many items, one item, zero items. `[render]` · [postels-law](../../../references/laws/interaction/postels-law.md)

---

Adapted from unslop by Damir Sokolovsky ([@heydamir](https://x.com/heydamir), https://github.com/heydamir/unslop), CC BY 4.0, with additional signs described in our own words from Anthropic's frontend-design skill, pbakaus/impeccable and Vercel's Web Interface Guidelines. See the plugin README for credits.
