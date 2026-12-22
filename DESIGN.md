---
name: miAuto
description: Ready-made automations for small businesses, presented as a working operations ledger.
colors:
  pine-ink: "#0e2a22"
  pine-deep: "#081d17"
  forest: "#145f48"
  forest-deep: "#0f4c3a"
  citrus: "#d7f26b"
  persimmon: "#e4572e"
  chalk: "#f4f5ef"
  sage-mist: "#e9ede3"
  paper: "#ffffff"
  ink-text: "#12241e"
  slate-moss: "#4d5f57"
  rule: "#d9ded4"
  rule-strong: "#8a9b90"
  forest-wash: "#e3eddc"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "clamp(2.5rem, 4.4vw, 3.85rem)"
    fontWeight: 700
    lineHeight: "1.03"
    letterSpacing: "-0.035em"
  section:
    fontFamily: "Bricolage Grotesque, Trebuchet MS, sans-serif"
    fontSize: "clamp(1.85rem, 3vw, 2.55rem)"
    fontWeight: 700
    lineHeight: "1.12"
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Onest, Segoe UI, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "1.6"
    letterSpacing: "0em"
  data:
    fontFamily: "DM Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: "1.5"
    letterSpacing: "0.06em"
rounded:
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "22px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "18px"
  lg: "24px"
  xl: "32px"
  2xl: "56px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.forest-deep}"
    textColor: "{colors.paper}"
  button-citrus:
    backgroundColor: "{colors.citrus}"
    textColor: "{colors.pine-deep}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-text}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-text}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "11px 13px"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-text}"
    rounded: "{rounded.md}"
    padding: "24px"
  run-sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-text}"
    rounded: "18px"
    padding: "22px"
  status-chip:
    backgroundColor: "{colors.forest-wash}"
    textColor: "{colors.forest}"
    typography: "{typography.data}"
    rounded: "{rounded.xs}"
    padding: "3px 8px"
---

# Design System: miAuto

## Overview

**Creative North Star: "The Operations Ledger"**

miAuto presents small-business automation as a live working record rather than a promise. The landing opens on a deep pine band with an authored white run-log sheet: four named templates, their triggers, durations, statuses, a daily run count and an operational line. The automation is the proof, so it sits in the first viewport instead of a stock photograph or abstract illustration.

The rest of the site reads like a well-kept ledger. Chalk-sage paper grounds carry flat white cards with single hairline borders and no decorative gradient fills. Headlines use Bricolage Grotesque with tight tracking; Onest carries readable body copy; DM Mono marks anything that behaves like data — timestamps, categories, prices' qualifiers, column headers and run metadata. Citrus is reserved for the main action and the closing band; persimmon marks step numbers, chart highlights and focus rings.

The system explicitly rejects the baseline's purple-gradient SaaS hero, stock dashboard photo, oversized soft cards and scroll-hidden content. Light and dark themes share the same hierarchy, and all copy remains the plain, practical voice of the product.

**Key Characteristics:**
- Deep pine ink bands (`#0e2a22`, `#081d17`) against chalk-sage paper (`#f4f5ef`, `#e9ede3`) and white surfaces.
- Citrus (`#d7f26b`) action colour used sparingly: hero primary button, active price badge, closing CTA band.
- Flat bordered cards with 16px radius, 1px hairline borders and offset-only shadows.
- Bricolage Grotesque display, Onest body, DM Mono data labels.
- Authored 24px stroke SVG icons for every template, feature and utility control.

## Colors

A pine-and-paper operations palette with two sharp accents: citrus for the next action, persimmon for markers and focus.

### Primary
- **Pine Ink** (#0e2a22): Hero background, featured pricing card, primary dark surface.
- **Pine Deep** (#081d17): Footer, dark-mode base, highest-contrast dark ground.
- **Forest** (#145f48): Primary buttons, links, brand mark, icon foreground on light surfaces.
- **Forest Deep** (#0f4c3a): Hover state for forest buttons and links.

### Secondary
- **Citrus** (#d7f26b): Hero emphasis line, hero primary CTA, price badge, closing CTA band. Never used for body text.
- **Persimmon** (#e4572e): Keyboard focus ring, last chart bar, testimonial/stage highlights.
- **Persimmon Ink** (#b23c1b): Step numerals on light backgrounds; dark mode uses #ff9a72.

### Neutral
- **Chalk** (#f4f5ef): Light-mode page ground.
- **Sage Mist** (#e9ede3): Alternating section ground and badge wash.
- **Paper** (#ffffff): Cards, inputs, and the hero run sheet.
- **Ink Text** (#12241e): Primary text on light grounds.
- **Slate Moss** (#4d5f57): Muted body copy on light grounds (6.2:1 on Chalk).
- **Rule** (#d9ded4): Card and table hairlines; **Rule Strong** (#8a9b90) for control outlines.
- **Forest Wash** (#e3eddc): Icon tiles and secondary chips on light grounds.

### Named Rules
**The Proof Ground Rule.** Deep pine is for evidence and closing — the hero run sheet, the featured plan, the footer and the final CTA — not for ordinary content sections. Body content stays on paper or chalk-sage.

**The One Citrus Rule.** No viewport carries more than one solid citrus call to action. Citrus marks the next step; if everything is citrus, nothing is.

## Typography

**Display / Body / Label-Mono Fonts:** Bricolage Grotesque (variable, self-hosted at `/fonts/bricolage-grotesque-*.woff2`) for headings and numerals; Onest (variable, self-hosted at `/fonts/onest-*.woff2`) for body and controls; DM Mono (400/500, self-hosted at `/fonts/dm-mono-*.woff2`) for data labels, status chips, metadata and table headings. Fallbacks are Trebuchet MS, Segoe UI/system-ui, and ui-monospace respectively.

### Hierarchy
- **Display** (Bricolage Grotesque 700, `clamp(2.5rem, 4.4vw, 3.85rem)`, line-height 1.03, tracking -0.035em): Hero headline only; one phrase in Citrus.
- **Headline** (Bricolage Grotesque 700, `clamp(1.85rem, 3vw, 2.55rem)`, line-height 1.12, tracking -0.03em): Section and page titles; keep to 1–2 lines where possible.
- **Title** (Bricolage Grotesque 700, 19–21px, tracking -0.02em): Card and feature titles.
- **Body** (Onest 400, 16px, line-height 1.6; 14.5–15.5px inside cards): Supporting copy, max measure 56–60ch.
- **Data Label** (DM Mono 500, 10.5–12px, uppercase, tracking 0.06–0.1em): Category badges, status chips, table headers, run metadata, filter labels, footer column headings.
- **Numeral** (Bricolage Grotesque 700, tabular numbers): Prices, step numbers, dashboard statistics and run totals.

## Layout

A 1160px container (`--container`) with 24px inline padding (18px under 600px). The landing is a vertical sequence of full-bleed bands: pine hero (84/88px vertical padding), paper popular templates, sage-mist steps, paper features, sage-mist testimonials, paper pricing, sage-mist FAQ, paper closing CTA, then pine-deep footer. Sections use 96px/88px padding, tightening to 64/60px under 600px.

The hero is a 1.06fr / 0.94fr grid with 56px gap and vertically centred columns; below 900px it stacks with the run sheet after the CTAs. Features and FAQ use asymmetric two-column layouts (0.85/1.15 and 0.8/1.2) with sticky section heads above 900px. Template catalog grids are 3 columns at desktop, 2 at 900px, 1 at 600px. Dashboard uses a four-cell stat strip, then a 1.1fr / 0.9fr two-column split.

Breakpoints: 1000px (tighten grids), 900px (tablet stack, mobile nav), 600px (single column, full-width buttons). Spacing rhythm runs 6 / 8 / 12 / 18 / 22 / 24 / 32 / 56 / 96px.

## Elevation & Depth

Depth is restrained and offset-only. Flat cards carry a 1px border and a small offset shadow; only the hero run sheet and the mobile menu use a pronounced lift. No inset glows, coloured drop shadows or blurred decorative blobs.

**Shadow Vocabulary**
- `--shadow-sm`: `0 1px 2px rgba(9, 33, 26, 0.06), 0 2px 8px -4px rgba(9, 33, 26, 0.1)` — resting cards, filters, table wrappers.
- `--shadow`: `0 2px 4px rgba(9, 33, 26, 0.06), 0 18px 36px -20px rgba(9, 33, 26, 0.24)` — card hover, mobile dropdown, featured plan.
- `--shadow-hero`: `0 30px 70px -28px rgba(0, 0, 0, 0.65)` — the hero run sheet against pine ink.

**The Flat Ledger Rule.** If a surface sits inside another card, it does not get its own border, radius and shadow; use a hairline rule or tonal wash instead.

## Shapes

Corners are consistent but not uniform: 16px for cards, panels and filter bars; 10px for buttons, inputs and icon tiles; 6px for badges, chips and tags; 18px for the run sheet; 22px for the closing CTA band; circular avatars. Borders are always 1px solid, using Rule on light grounds and #224137 in dark mode. Interactive controls use the stronger Rule Strong outline so they remain distinguishable from passive cards.

The signature shape is the **run-sheet tag**: a small citrus rectangle with mono uppercase text, docked across the top-right edge of the white hero ledger. Status chips are compact rectangles, not pills.

## Components

**Buttons** — Compact, rectangular, clearly tappable. `.btn` uses Onest 600 at 15px, 12px × 20px padding, 10px radius, 1px border, and a 1px lift on hover. `.btn-primary` is forest with white text and an offset shadow; hover deepens to Forest Deep. On pine ink, `.btn-primary` flips to citrus with Pine Deep text. `.btn-secondary` is paper with Rule Strong border; on pine ink it becomes transparent with a white hairline. `.btn-ghost` is text-only with a Sage Mist hover. `:focus-visible` uses a 3px Persimmon outline with 2px offset on every control.

**Cards** — `.card` is Paper, 1px Rule border, 16px radius, 24px padding and `--shadow-sm`. Template and post cards lift 3px with `--shadow` and a Rule Strong border on hover. Feature items are not cards: they are ruled rows separated by hairlines, with a 48px Forest Wash icon tile.

**Hero Run Sheet** — The signature proof object: a white 18px-radius panel on pine ink with a docked citrus tag, mono header row, four ruled run rows (38px Forest Wash icon tile, bold template name, mono trigger/duration meta, status chip), and a footer pairing a 32px tabular run total with a live-dot operational note. Rows enter with a short staggered rise; reduced-motion disables it.

**Status Chips** — DM Mono 500, 10.5px, 3px × 8px padding, 6px radius, capitalised label. Success/Active use #dff3e6 ground with #0f5b38 text; Running/Pending use #fbf0cf with #7a4a06; Failed uses #fde3db with #9b2c14. Dark mode uses translucent status grounds with lightened text.

**Inputs & Filters** — Paper fields with 1px Rule Strong border, 10px radius, 11px × 13px padding, Onest 15px. Focus replaces the border with Forest and adds a 3px `--focus-ring` halo. Invalid fields switch to the danger colour and reveal `.error-msg`. Filter bars group search, category and sort inside one bordered white panel with mono uppercase labels.

**Navigation** — 68px sticky header on the page ground with a 1px Rule bottom border. Brand is a 32px forest square with a white "m" plus the Bricolage wordmark. Links are Onest 500 at 14.5px; the current page gets a Forest Wash pill with forest text. The theme toggle and mobile menu button are 38–40px bordered squares using authored sun/moon and menu/close SVGs. Below 900px links collapse into a full-width dropdown panel.

**Pricing & Tables** — Three plan cards; the featured Growth card inverts to pine ink, lifts 8px and carries a citrus "Most popular" tag. Feature ticks are mask-rendered SVGs in Forest (citrus on the featured card). The comparison table sits in a bordered paper card with DM Mono uppercase headers, hairline row rules and 12px × 10px cells.

**Dashboard Panels** — Four stat cells share one bordered container with hairline dividers, DM Mono labels and Bricolage tabular values; deltas are forest. Chart bars use Forest with the final bar in Persimmon over hairline quarter rules. Quick links are flat surface-2 tiles with a Forest Wash hover.

## Do's and Don'ts

### Do:
- **Do** keep the pine-ink hero and footer as the only full-bleed dark bands in light mode, with the white run sheet as the focal proof object.
- **Do** use `--radius` (16px) for content cards and `--radius-sm` (10px) for controls, badges at `--radius-xs` (6px).
- **Do** set prices, run totals, step numerals and dashboard statistics in Bricolage Grotesque with `font-variant-numeric: tabular-nums`.
- **Do** use DM Mono uppercase for data labels, category badges, status chips and table headers, and Onest for every sentence of body copy.
- **Do** keep buttons at 12px × 20px padding with 10px radius, and the 3px Persimmon `:focus-visible` outline on all interactive elements.
- **Do** verify colour contrast to WCAG AA in both themes; `--muted` Slate Moss is tuned for ≥5.7:1 on Chalk, Sage Mist and Paper.

### Don't:
- **Don't** use gradient text, purple/pink accents, the legacy `--purple`/`--grad` aliases for new work, or decorative grid-line hero overlays.
- **Don't** bring back emoji or Unicode glyphs as interface icons; add a path to `src/components/Icon.astro` and render it at 24px viewBox with 1.75 stroke.
- **Don't** hide content behind scroll-triggered `.reveal` opacity; content is visible by default in full-page captures and without JavaScript.
- **Don't** add bordered cards inside cards, left-border blockquote side tabs, or blurred glow shadows; use hairline rules and tonal washes.
- **Don't** use solid citrus for more than one primary action per viewport, or for text on paper (it fails contrast).
- **Don't** use non-round offset-free shadows or pure black; shadows are tinted with `rgba(9, 33, 26, …)` in light mode.
