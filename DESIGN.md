# miAuto design direction

## Design Read

Reading this as: a small-business automation service site with a working demo dashboard, for shop owners and small teams, in a warm ledger-and-stamp visual language, dial ENERGY 2 / RHYTHM 3 / MOTION 1.

## Identity

miAuto is the quiet back-office helper a shop owner would trust with the books: plain-spoken, orderly and warm. The visual language borrows from a paper ledger and a rubber stamp: warm paper stock, deep ink green, one stamp-red accent, and ruled lines that mark where an entry starts or a total closes. It is not a developer tool and does not look like one.

- Name and logo: wordmark only ("miAuto" in the display serif, with a small ink square holding an italic "m" as a placeholder mark). No generated logo or avatar assets.
- Audience: cafe, hardware shop, florist and tutoring centre owners. People who live in WhatsApp and spreadsheets all day, not dashboards.
- Motif: the ledger rule. Double hairline rules open and close major sections and the footer; single hairlines separate entries. Rows, not floating cards, carry lists.

## Dials

- ENERGY 2 (balanced): confident editorial headline and one product preview in the hero; no decorative motion, glow or gradient.
- RHYTHM 3 (varied): hero (two columns with a docket), library (three ruled entries), how it works (inverted ink band, three numbered entries in a row), expectations (asymmetric intro plus ruled list), pricing (stacked ruled rows), FAQ (two columns with native details), closing (centred rule-framed band), footer (single compact block).
- MOTION 1 (calm): hover and focus feedback only, plus functional loading spinners and the toast. No scroll reveal, float loops, parallax or page fades. `prefers-reduced-motion` is respected.

## Palette (2 core + 1 accent)

Neutrals (paper, surface, ink, muted) sit outside the count.

- Core 1, ink green: `#18231e` text, `#f4eee2` paper, `#fffcf4` surface, `#ebe3d2` inset, `#46534b` muted. All AA on the surfaces they sit on.
- Core 2, ledger green: `#1b513b` links and primary actions in light mode. In dark mode actions invert to `#8dd3b1` with `#102019` text.
- Accent, stamp red: `#a9351c` (light) / `#f0906f` (dark) for the hero label, note rule, step numerals, FAQ marker, focus ring and closing rule. Used sparingly on signals and rules, never spread across cards.
- Dark theme mirrors the same roles on an ink-green ground (`#101712`, surface `#16211b`). Both themes share every component.
- Semantic statuses (success, warning, danger) are text labels with a tinted ground and border, never colour alone.

## Typography

- Display: Georgia, Iowan Old Style, Palatino Linotype, Times New Roman, serif. Reason: sturdy, screen-first serif with the voice of a newspaper or ledger. Warm and trustworthy for shop owners, with no network request and no font flash.
- UI and body: system-ui, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif. Reason: dense forms and dashboard tables stay crisp on every device with zero download cost.
- Mono: ui-monospace, SFMono-Regular, Menlo, Consolas only for code, keys and reference IDs. Never for headings.
- Scale: h1 `clamp(2.5rem, 5vw, 3.9rem)`, h2 `clamp(1.7rem, 3vw, 2.35rem)`, h3 `1.15rem`, body `1rem/1.6`, small `0.875rem`. Dashboard and auth headings use the UI face for working density.
- Labels are sentence case. No wide-tracked uppercase eyebrows.

## Shape and elevation

- Radius roles: 3px tags, 6px controls, 10px panels. Circle only for the spinner. Nothing is pill-shaped.
- Elevation: panels sit flat with a 1px hairline. Shadow appears only on the toast and the open mobile menu, because both overlay content.
- Glass blur, gradients and glow are not used.

## Layout and components

- Content column 1120px, 24px gutters (18px under 600px). Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64.
- Breakpoints follow content: 980px (hero and multi-column grids stop fitting), 860px (nav row stops fitting and collapses to a labelled Menu control), 600px (forms and dense pairs stack, type steps down).
- Interactive targets are at least 44px in both directions. Focus is a 3px stamp-red outline offset 2px, visible in both themes.
- Data views ship empty, loading and error states. Errors name what failed and offer a retry.
- Pricing is a ruled list, not three highlighted cards. The three plans are rows of one price list, so they read as options in a single ledger.
- Footer is one compact block of real destinations, not four template columns.

## Decision log (one line each)

- Warm paper and ink green: reads as a trusted ledger for shop owners, the opposite of a purple AI gradient.
- Stamp red accent: one signal colour for opening, step and focus cues, never spread across every card.
- Georgia headlines and system UI: character in public headings, speed and legibility in forms and dashboard.
- Ledger double rule: identity motif that needs no image and marks section boundaries as structure.
- Docket hero preview built from real template data: shows the product instead of a stock photo or fake metrics.
- Ruled entries instead of boxed cards in the library: pricing, steps and lists read like ledger lines and avoid identical floating cards.
- Inverted ink band for How it works: breaks section rhythm at the process moment without adding colour.
- Native details for the FAQ: keyboard and screen-reader behaviour comes from the platform and content never clips at zoom.
- MOTION 1: practical audience with nothing decorative to animate, so the page gives feedback only.
- Fictional labels kept or added on numeric sample data: the demo stays honest about invented figures.
